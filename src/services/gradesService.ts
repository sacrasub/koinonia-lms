import { supabase } from '@/lib/supabaseClient';
import { StudentGradeRecord, SituacaoAcademica } from '@/types';
import {
  getOfficialGradesForDisciplina,
  getOfficialGradesForStudent,
} from '@/data/officialGrades2026_2';

const EVENT_GRADES_UPDATED = 'lms_grades_updated';
const GRADES_CACHE_TTL_MS = 3 * 60 * 1000;
const syncDebounceTimers: Record<string, ReturnType<typeof setTimeout>> = {};
const lastDiscFetchMap: Record<string, number> = {};
const lastStudentFetchMap: Record<string, number> = {};

/**
 * Normaliza e-mail para comparação consistente
 */
export function normalizeEmail(email?: string): string {
  if (!email || email.trim() === '') return '';
  return email.toLowerCase().trim();
}

function parseOptionalNumber(val: any): number | null {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  return isNaN(num) ? null : num;
}

function mergeGradeMapsByTimestamp(
  base: Record<string, StudentGradeRecord>,
  incoming: Record<string, StudentGradeRecord>
): Record<string, StudentGradeRecord> {
  const merged: Record<string, StudentGradeRecord> = { ...base };
  for (const [key, rec] of Object.entries(incoming)) {
    if (!rec) continue;
    const prev = merged[key];
    if (!prev) {
      merged[key] = rec;
      continue;
    }
    const prevTs = Date.parse(prev.updated_at || '') || 0;
    const nextTs = Date.parse(rec.updated_at || '') || 0;
    if (nextTs >= prevTs) {
      merged[key] = rec;
    }
  }
  return merged;
}

function normalizeGradeRecord(
  raw: Partial<StudentGradeRecord>,
  fallbackEmail: string,
  fallbackDiscId: string
): StudentGradeRecord {
  const email = normalizeEmail(raw.student_email || fallbackEmail);
  return {
    id: raw.id,
    disciplina_id: raw.disciplina_id || fallbackDiscId,
    student_email: email,
    student_name: raw.student_name,
    av1: raw.av1 !== null && raw.av1 !== undefined ? Number(raw.av1) : null,
    av2: raw.av2 !== null && raw.av2 !== undefined ? Number(raw.av2) : null,
    trabalho: raw.trabalho !== null && raw.trabalho !== undefined ? Number(raw.trabalho) : null,
    recuperacao: raw.recuperacao !== null && raw.recuperacao !== undefined ? Number(raw.recuperacao) : null,
    faltas: Math.max(0, Number(raw.faltas || 0)),
    observacoes: raw.observacoes || '',
    status_fechamento: raw.status_fechamento === 'fechado' ? 'fechado' : 'aberto',
    updated_at: raw.updated_at,
    updated_by: raw.updated_by,
  };
}

/**
 * Calcula a média aritmética/ponderada e a situação acadêmica oficial do Seminário Koinonia.
 * - Média >= 7.0: Aprovado
 * - 5.0 <= Média < 7.0: Em Recuperação
 * - Média < 5.0: Reprovado
 * - Faltas > 4 (em 16 aulas): Reprovado por Faltas (critério prioritário de reprovação)
 */
export function calculateGradeResult(grade?: Partial<StudentGradeRecord>): {
  media: number | null;
  mediaDisplay: string;
  situacao: SituacaoAcademica;
  color: string;
  badgeBg: string;
} {
  if (!grade) {
    return {
      media: null,
      mediaDisplay: '-',
      situacao: 'Cursando',
      color: 'text-slate-500',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
    };
  }

  const av1 = grade.av1 !== null && grade.av1 !== undefined ? Number(grade.av1) : null;
  const av2 = grade.av2 !== null && grade.av2 !== undefined ? Number(grade.av2) : null;
  const trab = grade.trabalho !== null && grade.trabalho !== undefined ? Number(grade.trabalho) : null;
  const rec = grade.recuperacao !== null && grade.recuperacao !== undefined ? Number(grade.recuperacao) : null;
  const faltas = Number(grade.faltas || 0);

  // Critério eliminatório: limite máximo de 4 faltas em 16 aulas (25% de ausências)
  if (faltas > 4) {
    return {
      media: null,
      mediaDisplay: av1 !== null || av2 !== null ? 'Rep. Faltas' : '-',
      situacao: 'Reprovado por Faltas',
      color: 'text-rose-600',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-300 font-bold',
    };
  }

  const values = [av1, av2, trab].filter((v): v is number => v !== null && !isNaN(v));
  if (values.length === 0) {
    return {
      media: null,
      mediaDisplay: '-',
      situacao: 'Cursando',
      color: 'text-slate-500',
      badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
    };
  }

  const sum = values.reduce((acc, val) => acc + val, 0);
  let media = parseFloat((sum / values.length).toFixed(1));

  // Aplicação da recuperação quando lançada
  if (rec !== null && !isNaN(rec) && media < 7.0) {
    media = parseFloat(Math.min(10, Math.max(media, (media + rec) / 2)).toFixed(1));
  }

  if (media >= 7.0) {
    return {
      media,
      mediaDisplay: media.toFixed(1),
      situacao: 'Aprovado',
      color: 'text-emerald-700',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-extrabold shadow-xs',
    };
  } else if (media >= 5.0) {
    return {
      media,
      mediaDisplay: media.toFixed(1),
      situacao: 'Em Recuperação',
      color: 'text-amber-700',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-300 font-bold',
    };
  } else {
    return {
      media,
      mediaDisplay: media.toFixed(1),
      situacao: 'Reprovado',
      color: 'text-rose-700',
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-300 font-bold',
    };
  }
}

// -----------------------------------------------------------------------------
// LEITURA LOCAL-FIRST (TTFB < 50ms) E SINCRONIZAÇÃO EM NUVEM
// -----------------------------------------------------------------------------

/**
 * Carrega notas de uma disciplina para a visão do Professor / Admin.
 * Mescla notas oficiais 2026.2 + cache local + nuvem via /api/grades (respeitando TTL de 3 min).
 */
export async function getGradesForDisciplina(
  disciplinaId: string,
  force: boolean = false
): Promise<Record<string, StudentGradeRecord>> {
  if (!disciplinaId) return {};

  const officialBaseline = getOfficialGradesForDisciplina(disciplinaId);
  const storageKey = `lms_gradebook_v1_${disciplinaId}`;
  let localData: Record<string, StudentGradeRecord> = {};

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        localData = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Erro ao ler cache de notas:', e);
    }
  }

  let merged = mergeGradeMapsByTimestamp(officialBaseline, localData);

  const now = Date.now();
  const lastFetch = lastDiscFetchMap[disciplinaId] || 0;
  if (!force && now - lastFetch < GRADES_CACHE_TTL_MS && Object.keys(merged).length > 0) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, JSON.stringify(merged));
      } catch {}
    }
    return merged;
  }

  try {
    const res = await fetch(`/api/grades?disciplinaId=${encodeURIComponent(disciplinaId)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.ok && json.grades && typeof json.grades === 'object') {
        const cloudMap: Record<string, StudentGradeRecord> = {};
        for (const [email, raw] of Object.entries(json.grades)) {
          const norm = normalizeEmail(email);
          cloudMap[norm] = normalizeGradeRecord(raw as any, norm, disciplinaId);
        }
        merged = mergeGradeMapsByTimestamp(merged, cloudMap);
        lastDiscFetchMap[disciplinaId] = Date.now();
      }
    }
  } catch (err) {
    console.warn('Fallback offline para grades da disciplina:', err);
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(storageKey, JSON.stringify(merged));
    } catch {}
  }

  return merged;
}

/**
 * Carrega todas as notas do Aluno matriculado (Meu Boletim).
 * Retorna baseline oficial + cache local e consulta student_sync (< 2 KB) respeitando TTL.
 */
export async function getGradesForStudent(
  studentEmail: string,
  force: boolean = false
): Promise<Record<string, StudentGradeRecord>> {
  const normEmail = normalizeEmail(studentEmail);
  if (!normEmail) return {};

  const officialBaseline = getOfficialGradesForStudent(normEmail);
  const storageKey = `lms_student_grades_v1_${normEmail}`;
  let localData: Record<string, StudentGradeRecord> = {};

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        localData = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Erro ao ler cache de boletim do aluno:', e);
    }
  }

  let merged = mergeGradeMapsByTimestamp(officialBaseline, localData);

  const now = Date.now();
  const lastFetch = lastStudentFetchMap[normEmail] || 0;
  if (!force && now - lastFetch < GRADES_CACHE_TTL_MS) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, JSON.stringify(merged));
      } catch {}
    }
    return merged;
  }

  try {
    const { data, error } = await supabase
      .from('student_sync')
      .select('student_notes')
      .eq('email', normEmail)
      .limit(1);

    if (!error && data && data.length > 0) {
      const cloudGrades = data[0]?.student_notes?.grades;
      if (cloudGrades && typeof cloudGrades === 'object') {
        const cloudMap: Record<string, StudentGradeRecord> = {};
        for (const [discId, raw] of Object.entries(cloudGrades)) {
          cloudMap[discId] = normalizeGradeRecord(raw as any, normEmail, discId);
        }
        merged = mergeGradeMapsByTimestamp(merged, cloudMap);
      }
      lastStudentFetchMap[normEmail] = Date.now();
    }
  } catch (err) {
    console.warn('Fallback offline para boletim do aluno:', err);
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(storageKey, JSON.stringify(merged));
    } catch {}
  }

  return merged;
}

async function getBearerAuthHeader(): Promise<Record<string, string>> {
  try {
    let { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      const refreshed = await supabase.auth.refreshSession().catch(() => null);
      session = refreshed?.data?.session ?? null;
    }
    if (session?.access_token) {
      return { Authorization: `Bearer ${session.access_token}` };
    }
  } catch {}
  return {};
}

// -----------------------------------------------------------------------------
// GRAVAÇÃO NA NUVEM VIA /api/grades
// -----------------------------------------------------------------------------

/**
 * Salva uma nota de aluno no cache local e agenda o envio na nuvem com debounce.
 */
export async function saveStudentGrade(
  record: StudentGradeRecord,
  immediateCloudSync: boolean = false
): Promise<{ success: boolean; error?: string }> {
  const normEmail = normalizeEmail(record.student_email);
  if (!normEmail || !record.disciplina_id) {
    return { success: false, error: 'Dados incompletos' };
  }

  const nowIso = new Date().toISOString();
  const normalizedRecord: StudentGradeRecord = {
    ...record,
    student_email: normEmail,
    av1: parseOptionalNumber(record.av1),
    av2: parseOptionalNumber(record.av2),
    trabalho: parseOptionalNumber(record.trabalho),
    recuperacao: parseOptionalNumber(record.recuperacao),
    faltas: Math.max(0, Number(record.faltas || 0)),
    observacoes: record.observacoes || '',
    status_fechamento: record.status_fechamento || 'aberto',
    updated_at: nowIso,
    updated_by: record.updated_by || 'docente',
  };

  const discStorageKey = `lms_gradebook_v1_${record.disciplina_id}`;
  const studentStorageKey = `lms_student_grades_v1_${normEmail}`;

  // 1. Atualização Otimista no LocalStorage (0ms)
  if (typeof window !== 'undefined') {
    try {
      const currentDiscMap = JSON.parse(localStorage.getItem(discStorageKey) || '{}');
      currentDiscMap[normEmail] = normalizedRecord;
      localStorage.setItem(discStorageKey, JSON.stringify(currentDiscMap));

      const currentStudentMap = JSON.parse(localStorage.getItem(studentStorageKey) || '{}');
      currentStudentMap[record.disciplina_id] = normalizedRecord;
      localStorage.setItem(studentStorageKey, JSON.stringify(currentStudentMap));

      window.dispatchEvent(
        new CustomEvent(EVENT_GRADES_UPDATED, {
          detail: { disciplinaId: record.disciplina_id, email: normEmail },
        })
      );
    } catch (e) {
      console.warn('Erro ao atualizar storage local de notas:', e);
    }
  }

  const executeCloudUpsert = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const authHeaders = await getBearerAuthHeader();
      if (!authHeaders.Authorization) {
        return { success: false, error: 'Sessão expirada. Reconecte sua conta Google.' };
      }
      const res = await fetch('/api/grades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({ record: normalizedRecord }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        return { success: false, error: errBody?.error || 'Erro ao salvar na nuvem' };
      }
      return { success: true };
    } catch (e: any) {
      console.warn('Erro ao comunicar com /api/grades:', e);
      return { success: false, error: e?.message || 'Erro de conexão' };
    }
  };

  if (immediateCloudSync) {
    return await executeCloudUpsert();
  }

  // Debounce de 1500ms para evitar explosão de requisições durante digitação
  const debounceKey = `${record.disciplina_id}_${normEmail}`;
  if (syncDebounceTimers[debounceKey]) {
    clearTimeout(syncDebounceTimers[debounceKey]);
  }

  return new Promise((resolve) => {
    syncDebounceTimers[debounceKey] = setTimeout(async () => {
      delete syncDebounceTimers[debounceKey];
      const res = await executeCloudUpsert();
      resolve(res);
    }, 1500);
  });
}

/**
 * Salva lote completo de notas de uma disciplina (ex: ao clicar em "Salvar Boletim")
 */
export async function saveBatchGrades(
  disciplinaId: string,
  records: StudentGradeRecord[]
): Promise<{ success: boolean; count: number; error?: string }> {
  if (!disciplinaId || !records || records.length === 0) {
    return { success: true, count: 0 };
  }

  const nowIso = new Date().toISOString();
  const storageKey = `lms_gradebook_v1_${disciplinaId}`;
  const map: Record<string, StudentGradeRecord> = {};

  const payloads: StudentGradeRecord[] = records.map((r) => {
    const normEmail = normalizeEmail(r.student_email);
    const item: StudentGradeRecord = {
      ...r,
      disciplina_id: disciplinaId,
      student_email: normEmail,
      av1: parseOptionalNumber(r.av1),
      av2: parseOptionalNumber(r.av2),
      trabalho: parseOptionalNumber(r.trabalho),
      recuperacao: parseOptionalNumber(r.recuperacao),
      faltas: Math.max(0, Number(r.faltas || 0)),
      observacoes: r.observacoes || '',
      status_fechamento: r.status_fechamento || 'aberto',
      updated_at: nowIso,
      updated_by: r.updated_by || 'docente',
    };
    map[normEmail] = item;
    return item;
  });

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(storageKey, JSON.stringify(map));
      window.dispatchEvent(new CustomEvent(EVENT_GRADES_UPDATED, { detail: { disciplinaId } }));
    } catch (e) {
      console.warn('Erro ao salvar lote de notas no storage:', e);
    }
  }

  try {
    const authHeaders = await getBearerAuthHeader();
    if (!authHeaders.Authorization) {
      return {
        success: false,
        count: payloads.length,
        error: 'Sessão expirada. Reconecte sua conta Google.',
      };
    }

    const res = await fetch('/api/grades', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
      },
      body: JSON.stringify({ records: payloads }),
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      return {
        success: false,
        count: payloads.length,
        error: errBody?.error || 'Erro ao salvar lote na nuvem',
      };
    }
    return { success: true, count: payloads.length };
  } catch (err: any) {
    return { success: false, count: payloads.length, error: err?.message };
  }
}

/**
 * Remove/limpa o registro de notas de um aluno para uma disciplina.
 */
export async function deleteStudentGrade(
  disciplinaId: string,
  studentEmail: string
): Promise<{ success: boolean; error?: string }> {
  const normEmail = normalizeEmail(studentEmail);
  if (!normEmail || !disciplinaId) return { success: false, error: 'Dados incompletos' };

  const discStorageKey = `lms_gradebook_v1_${disciplinaId}`;
  const studentStorageKey = `lms_student_grades_v1_${normEmail}`;

  if (typeof window !== 'undefined') {
    try {
      const currentDiscMap = JSON.parse(localStorage.getItem(discStorageKey) || '{}');
      delete currentDiscMap[normEmail];
      localStorage.setItem(discStorageKey, JSON.stringify(currentDiscMap));

      const currentStudentMap = JSON.parse(localStorage.getItem(studentStorageKey) || '{}');
      delete currentStudentMap[disciplinaId];
      localStorage.setItem(studentStorageKey, JSON.stringify(currentStudentMap));

      window.dispatchEvent(
        new CustomEvent(EVENT_GRADES_UPDATED, { detail: { disciplinaId, email: normEmail } })
      );
    } catch (e) {
      console.warn('Erro ao deletar nota localmente:', e);
    }
  }

  try {
    const authHeaders = await getBearerAuthHeader();
    if (!authHeaders.Authorization) {
      return { success: false, error: 'Sessão expirada.' };
    }
    const res = await fetch(
      `/api/grades?disciplinaId=${encodeURIComponent(disciplinaId)}&studentEmail=${encodeURIComponent(normEmail)}`,
      {
        method: 'DELETE',
        headers: authHeaders,
      }
    );
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      return { success: false, error: errBody?.error || 'Erro ao remover nota na nuvem' };
    }
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message };
  }
}
