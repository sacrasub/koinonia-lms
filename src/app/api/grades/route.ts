import { NextRequest, NextResponse } from 'next/server';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_AUTHORIZED_USERS } from '@/lib/authConfig';
import { StudentGradeRecord } from '@/types';
import {
  getOfficialGradesForDisciplina,
  getOfficialGradesForStudent,
} from '@/data/officialGrades2026_2';

export const dynamic = 'force-dynamic';

const MASTER_ADMINS = new Set([
  'sacrasub@gmail.com',
  'sacrasub03@gmail.com',
  'riffocristianmision@gmail.com',
  'ead@uiecbead.com.br',
  'tondedez@gmail.com',
  'karla.direcao@uiecbead.com.br',
]);

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function normalizeEmail(email?: string | null): string {
  return String(email || '').toLowerCase().trim();
}

function parseOptionalNumber(val: any): number | null {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  return isNaN(num) ? null : Math.max(0, Math.min(10, num));
}

function sanitizeGradeRecord(
  raw: Partial<StudentGradeRecord>,
  fallbackEmail?: string,
  fallbackDiscId?: string
): StudentGradeRecord | null {
  const student_email = normalizeEmail(raw.student_email || fallbackEmail);
  const disciplina_id = String(raw.disciplina_id || fallbackDiscId || '').trim();
  if (!student_email || !disciplina_id) return null;

  return {
    disciplina_id,
    student_email,
    student_name: raw.student_name ? String(raw.student_name) : undefined,
    av1: parseOptionalNumber(raw.av1),
    av2: parseOptionalNumber(raw.av2),
    trabalho: parseOptionalNumber(raw.trabalho),
    recuperacao: parseOptionalNumber(raw.recuperacao),
    faltas: Math.max(0, Math.min(16, Number(raw.faltas || 0))),
    observacoes: raw.observacoes ? String(raw.observacoes) : '',
    status_fechamento: raw.status_fechamento === 'fechado' ? 'fechado' : 'aberto',
    updated_at: raw.updated_at || new Date().toISOString(),
    updated_by: raw.updated_by || 'docente',
  };
}

async function resolveCallerRole(
  adminClient: SupabaseClient,
  req: NextRequest
): Promise<{ email: string; isStaff: boolean } | null> {
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : '';
  if (!token) return null;

  try {
    const { data, error } = await adminClient.auth.getUser(token);
    if (error || !data?.user?.email) return null;
    const email = normalizeEmail(data.user.email);

    if (MASTER_ADMINS.has(email)) return { email, isStaff: true };

    const initUser = INITIAL_AUTHORIZED_USERS[email];
    if (
      initUser &&
      (initUser.roles.includes('admin') || initUser.roles.includes('professor'))
    ) {
      return { email, isStaff: true };
    }

    try {
      const { data: userRow } = await adminClient
        .from('users')
        .select('role')
        .eq('email', email)
        .limit(1);
      if (userRow && userRow[0] && (userRow[0].role === 'admin' || userRow[0].role === 'professor')) {
        return { email, isStaff: true };
      }
    } catch {}

    try {
      const { data: rbacRow } = await adminClient
        .from('materiais')
        .select('file_url')
        .eq('title', 'system_rbac_users')
        .limit(1);
      if (rbacRow && rbacRow[0]?.file_url) {
        const parsed = JSON.parse(rbacRow[0].file_url) as Record<
          string,
          { roles?: string[]; defaultRole?: string }
        >;
        const entry = parsed?.[email];
        if (
          entry &&
          (entry.roles?.includes('admin') ||
            entry.roles?.includes('professor') ||
            entry.defaultRole === 'admin' ||
            entry.defaultRole === 'professor')
        ) {
          return { email, isStaff: true };
        }
      }
    } catch {}

    return { email, isStaff: false };
  } catch {
    return null;
  }
}

function mergePreferringNewer(
  base: StudentGradeRecord | undefined,
  incoming: StudentGradeRecord | undefined
): StudentGradeRecord | undefined {
  if (!base) return incoming;
  if (!incoming) return base;
  const baseTs = Date.parse(base.updated_at || '') || 0;
  const incTs = Date.parse(incoming.updated_at || '') || 0;
  return incTs >= baseTs ? incoming : base;
}

/**
 * GET /api/grades?studentEmail=... OR ?disciplinaId=...
 * Retorna notas mescladas (oficial 2026.2 + nuvem student_sync.student_notes.grades).
 */
export async function GET(req: NextRequest) {
  const studentEmail = normalizeEmail(req.nextUrl.searchParams.get('studentEmail'));
  const disciplinaId = String(req.nextUrl.searchParams.get('disciplinaId') || '').trim();

  if (!studentEmail && !disciplinaId) {
    return NextResponse.json(
      { ok: false, error: 'Informe studentEmail ou disciplinaId.' },
      { status: 400 }
    );
  }

  const adminClient = getSupabaseAdmin();

  if (studentEmail) {
    const merged: Record<string, StudentGradeRecord> = {
      ...getOfficialGradesForStudent(studentEmail),
    };

    if (adminClient) {
      try {
        const { data } = await adminClient
          .from('student_sync')
          .select('student_notes')
          .eq('email', studentEmail)
          .limit(1);

        const cloudGrades = data?.[0]?.student_notes?.grades;
        if (cloudGrades && typeof cloudGrades === 'object') {
          for (const [discId, raw] of Object.entries(cloudGrades)) {
            const clean = sanitizeGradeRecord(raw as any, studentEmail, discId);
            if (clean) {
              const best = mergePreferringNewer(merged[discId], clean);
              if (best) merged[discId] = best;
            }
          }
        }
      } catch (err) {
        console.warn('[API /api/grades] Fallback para notas oficiais (studentEmail):', err);
      }
    }

    return NextResponse.json(
      { ok: true, grades: merged },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // Modo disciplinaId (Livro de Notas do Professor/Admin)
  const merged: Record<string, StudentGradeRecord> = {
    ...getOfficialGradesForDisciplina(disciplinaId),
  };

  if (adminClient) {
    try {
      const { data } = await adminClient
        .from('student_sync')
        .select('email, student_notes');

      if (Array.isArray(data)) {
        for (const row of data) {
          const email = normalizeEmail(row.email);
          const raw = row.student_notes?.grades?.[disciplinaId];
          if (email && raw) {
            const clean = sanitizeGradeRecord(raw, email, disciplinaId);
            if (clean) {
              const best = mergePreferringNewer(merged[email], clean);
              if (best) merged[email] = best;
            }
          }
        }
      }
    } catch (err) {
      console.warn('[API /api/grades] Fallback para notas oficiais (disciplinaId):', err);
    }
  }

  return NextResponse.json(
    { ok: true, grades: merged },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

async function upsertGradesIntoStudentSync(
  adminClient: SupabaseClient,
  records: StudentGradeRecord[]
): Promise<number> {
  const grouped: Record<string, StudentGradeRecord[]> = {};
  for (const rec of records) {
    const email = normalizeEmail(rec.student_email);
    if (!grouped[email]) grouped[email] = [];
    grouped[email].push(rec);
  }

  let savedCount = 0;
  for (const [email, list] of Object.entries(grouped)) {
    const { data: existingRows } = await adminClient
      .from('student_sync')
      .select('email, student_notes')
      .eq('email', email)
      .limit(1);

    const existing = existingRows?.[0];
    const currentNotes =
      existing?.student_notes && typeof existing.student_notes === 'object'
        ? { ...existing.student_notes }
        : {
            textNotes: {},
            cornellNotes: {},
            lessonAttendanceStatus: {},
          };

    const nextGrades: Record<string, StudentGradeRecord> = {
      ...(currentNotes.grades && typeof currentNotes.grades === 'object'
        ? currentNotes.grades
        : {}),
    };

    for (const rec of list) {
      nextGrades[rec.disciplina_id] = rec;
    }

    currentNotes.grades = nextGrades;

    if (existing) {
      const { error } = await adminClient
        .from('student_sync')
        .update({
          student_notes: currentNotes,
          updated_at: new Date().toISOString(),
        })
        .eq('email', email);
      if (!error) savedCount += list.length;
    } else {
      const { error } = await adminClient
        .from('student_sync')
        .upsert(
          {
            email,
            completed_lessons: {},
            student_notes: currentNotes,
            portal_profile: null,
            checklist_tasks: null,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'email' }
        );
      if (!error) savedCount += list.length;
    }
  }

  return savedCount;
}

/**
 * POST /api/grades
 * Body: { record: StudentGradeRecord } OU { records: StudentGradeRecord[] }
 */
export async function POST(req: NextRequest) {
  const adminClient = getSupabaseAdmin();
  if (!adminClient) {
    return NextResponse.json(
      { ok: false, error: 'Supabase não configurado no servidor.' },
      { status: 500 }
    );
  }

  const caller = await resolveCallerRole(adminClient, req);
  if (!caller) {
    return NextResponse.json(
      { ok: false, error: 'Sessão Google expirada ou não autenticada.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const rawList: Partial<StudentGradeRecord>[] = Array.isArray(body?.records)
      ? body.records
      : body?.record
      ? [body.record]
      : [];

    const sanitized: StudentGradeRecord[] = [];
    for (const item of rawList) {
      const clean = sanitizeGradeRecord(item);
      if (!clean) continue;
      if (!caller.isStaff && clean.student_email !== caller.email) {
        return NextResponse.json(
          { ok: false, error: 'Sem permissão para alterar notas de outro aluno.' },
          { status: 403 }
        );
      }
      sanitized.push(clean);
    }

    if (sanitized.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Nenhum registro válido enviado.' },
        { status: 400 }
      );
    }

    const saved = await upsertGradesIntoStudentSync(adminClient, sanitized);
    return NextResponse.json({ ok: true, count: saved });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Erro ao salvar notas.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/grades?disciplinaId=...&studentEmail=...
 */
export async function DELETE(req: NextRequest) {
  const adminClient = getSupabaseAdmin();
  if (!adminClient) {
    return NextResponse.json(
      { ok: false, error: 'Supabase não configurado no servidor.' },
      { status: 500 }
    );
  }

  const caller = await resolveCallerRole(adminClient, req);
  if (!caller) {
    return NextResponse.json(
      { ok: false, error: 'Sessão Google expirada ou não autenticada.' },
      { status: 401 }
    );
  }

  const disciplinaId = String(req.nextUrl.searchParams.get('disciplinaId') || '').trim();
  const studentEmail = normalizeEmail(req.nextUrl.searchParams.get('studentEmail'));
  if (!disciplinaId || !studentEmail) {
    return NextResponse.json(
      { ok: false, error: 'Informe disciplinaId e studentEmail.' },
      { status: 400 }
    );
  }

  if (!caller.isStaff && studentEmail !== caller.email) {
    return NextResponse.json(
      { ok: false, error: 'Sem permissão para remover notas de outro aluno.' },
      { status: 403 }
    );
  }

  try {
    const { data: existingRows } = await adminClient
      .from('student_sync')
      .select('student_notes')
      .eq('email', studentEmail)
      .limit(1);

    const existing = existingRows?.[0];
    if (existing?.student_notes?.grades?.[disciplinaId]) {
      const nextNotes = { ...existing.student_notes };
      const nextGrades = { ...nextNotes.grades };
      delete nextGrades[disciplinaId];
      nextNotes.grades = nextGrades;

      await adminClient
        .from('student_sync')
        .update({
          student_notes: nextNotes,
          updated_at: new Date().toISOString(),
        })
        .eq('email', studentEmail);
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Erro ao remover nota.' },
      { status: 500 }
    );
  }
}
