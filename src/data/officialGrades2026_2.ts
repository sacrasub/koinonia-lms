import { StudentGradeRecord } from '@/types';

/**
 * ==============================================================================
 * KOINONIA LMS — LANÇAMENTO OFICIAL DE NOTAS (SEMESTRE 2026.2 • TURMA A)
 * ==============================================================================
 * Fontes oficiais conferidas célula a célula (06/12/2026):
 * - disc-1: História do Congregacionalismo (Profº Ary Júnior) — AV2 (Forms 24/11/2026)
 * - disc-2: História do Pensamento Cristão II (Profº Hilário José Bispo da Graça) — AV1, AV2, Faltas
 * - disc-3: Aconselhamento Bíblico II (Profº Uilian Santos) — AV1, AV2, Faltas
 * - disc-4: Direitos Humanos (Profº Cleiton Barbirato) — AV1, AV2, Faltas
 * - disc-5: Ética Cristã (Profª Karoline Evangelista Paz) — AV1, AV2, Faltas
 * - disc-7 / disc-b-7: Plantação e Revitalização de Igrejas II (Profº Thácyto Lessa) — Part.+AV1, Resumo (Trabalho), AV2
 */

export const OFFICIAL_GRADES_RELEASE_ISO = '2026-12-06T21:15:00.000Z';

type GradeSeedEntry = {
  av1?: number | null;
  av2?: number | null;
  trabalho?: number | null;
  faltas?: number;
  observacoes?: string;
  status_fechamento?: 'aberto' | 'fechado';
};

function roundOne(val: number): number {
  return Math.round(val * 10) / 10;
}

function fmtPt(val: number | null): string {
  return val === null ? 'Em branco' : val.toFixed(1).replace('.', ',');
}

function bothPlantacao(
  part: number,
  av1Prova: number | null,
  resumo: number | null,
  av2: number | null
): Record<'disc-7' | 'disc-b-7', GradeSeedEntry> {
  const av1Total = roundOne(part + (av1Prova ?? 0));
  const trabalhoVal = roundOne(resumo ?? 0);
  const av2Val = roundOne(av2 ?? 0);
  const hasBlank = av1Prova === null || resumo === null || av2 === null;

  const missingParts: string[] = [];
  if (av1Prova === null) missingParts.push('AV1');
  if (resumo === null) missingParts.push('Resumo');
  if (av2 === null) missingParts.push('AV2');

  const breakdown = `Diário oficial 2026.2 — Profº Thácyto Lessa (Part. ${part.toFixed(1).replace('.', ',')} + Prova ${fmtPt(av1Prova)} = AV1 ${av1Total.toFixed(1).replace('.', ',')} | Resumo: ${fmtPt(resumo)} | AV2: ${fmtPt(av2)}).`;
  const observacoes = hasBlank
    ? `${breakdown} Pendência em branco (${missingParts.join(', ')}) lançada provisoriamente como 0,0: procure ou reenvie o trabalho identificado com seu nome ao Profº Thácyto Lessa.`
    : breakdown;

  const entry: GradeSeedEntry = {
    av1: av1Total,
    trabalho: trabalhoVal,
    av2: av2Val,
    faltas: 0,
    observacoes,
    status_fechamento: hasBlank ? 'aberto' : 'fechado',
  };

  return {
    'disc-7': { ...entry },
    'disc-b-7': { ...entry },
  };
}

type StudentOfficialSeed = {
  name: string;
  emails: string[];
  grades: Record<string, GradeSeedEntry>;
};

const STUDENT_SEEDS: StudentOfficialSeed[] = [
  {
    name: 'Adriel de Carvalho Oliveira',
    emails: ['adrielfofucho@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 8.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 8.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 8.5),
    },
  },
  {
    name: 'Alcimar Luiz da Silva',
    emails: ['alcimarluizdasilva3@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 5.0, 8.5),
    },
  },
  {
    name: 'Andréa Pimentel Mariano e Silva',
    emails: ['andreapimentelmarianoesilvasil@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 4, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.8),
    },
  },
  {
    name: 'Camila Galante Balbi Vieira',
    emails: ['camilagbalbi@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 4, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.5),
    },
  },
  {
    name: 'Carla Pereira dos Santos de Almeida',
    emails: ['carliidasa@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 8.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 9.0, av2: 7.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.3),
    },
  },
  {
    name: 'Celso da Silva Oliveira',
    emails: ['co4917463@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 8.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 4.5, 10.0, 8.5),
    },
  },
  {
    name: 'Cristian Marcelo Riffo Varela',
    emails: ['riffocristianmision@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 9.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.0),
    },
  },
  {
    name: 'Cristiano do Sacramento Soares',
    emails: ['sacrasub@gmail.com', 'sacrasub03@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 9.0, av2: 9.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 0.0, 10.0, 9.5),
    },
  },
  {
    name: 'Daniel Rodrigues Martins',
    emails: ['seminaristadanielrj@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.7),
    },
  },
  {
    name: 'Dijair Martins de Oliveira',
    emails: ['dijairoliveira12@gmail.com', 'dijarioliveira12@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-4': { av1: 7.0, av2: 7.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 3.5, null, 8.0),
    },
  },
  {
    name: 'Grazielle Guimarães Nascimento',
    emails: ['grazguimaraes@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 8.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 3.5, 5.0, 9.6),
    },
  },
  {
    name: 'Jefferson dos Santos Araújo',
    emails: ['jeffersonpensador1@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 8.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 0.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo (Média 5,0 — verificar exame de recuperação/AV3).', status_fechamento: 'aberto' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 8.0, av2: 6.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
    },
  },
  {
    name: 'João Alexandre de Souza Lemos',
    emails: ['allemos01@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 8.0, av2: 6.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 4, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.0),
    },
  },
  {
    name: 'Jorge Lucas Pinheiro Gomes da Silva',
    emails: ['jorge.pgsilva@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: null, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos (AV1 lançada; AV2 em aberto no diário).', status_fechamento: 'aberto' },
      'disc-4': { av1: 10.0, av2: 9.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 10.0),
    },
  },
  {
    name: 'Josias Ribeiro Costa',
    emails: ['josiasrcosta@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 9.0, av2: 8.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
    },
  },
  {
    name: 'Marcus Vinicius Soares Conteiro',
    emails: ['marcusconteiro.agro@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: null, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos (AV1 lançada; AV2 em aberto no diário).', status_fechamento: 'aberto' },
      'disc-4': { av1: 9.0, av2: 9.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 4, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
    },
  },
  {
    name: 'Marlon Luiz da Silva Pimentel',
    emails: ['marlonluizdasilvapimentel@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 8.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 7.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 4.5, 7.5, 9.4),
    },
  },
  {
    name: 'Maycoln de Paiva Farias',
    emails: ['maycolnpfarias@gmail.com'],
    grades: {
      'disc-2': { av1: 9.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: null, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos (AV1 lançada; AV2 em aberto no diário).', status_fechamento: 'aberto' },
      'disc-4': { av1: 9.0, av2: 9.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, null, 9.5),
    },
  },
  {
    name: 'Paulo Henrique da Silva Pereira',
    emails: ['paulopetinho@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 8.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 7.0, av2: 9.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 0.0, 9.5, 6.6),
    },
  },
  {
    name: 'Paulo Henrique do Ó Lima',
    emails: ['paulohlima2003@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 7.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: null, av2: null, faltas: 0, observacoes: 'Notas AV1/AV2 em aberto no diário docente — Profº Uilian Santos.', status_fechamento: 'aberto' },
      'disc-4': { av1: 9.0, av2: 7.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 4.5, 10.0, 8.5),
    },
  },
  {
    name: 'Rejane Arruda Corrêa de Brito',
    emails: ['rejanearruda1@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 9.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 8.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.3),
    },
  },
  {
    name: 'Rodrigo de Oliveira Morais',
    emails: ['rmorais74@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 8.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 9.0, 8.9),
    },
  },
  {
    name: 'Rosiane de Lima Costa da Silva',
    emails: ['rosianelcs73@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 2, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 3, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 10.0),
    },
  },
  {
    name: 'Salatiel da Fonseca Rodrigues',
    emails: ['rsalatiel63@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profº Uilian Santos.', status_fechamento: 'fechado' },
      'disc-4': { av1: 10.0, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: null, av2: null, faltas: 3, observacoes: 'Notas AV1/AV2 em aberto no diário docente — Profª Karoline Evangelista Paz.', status_fechamento: 'aberto' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.7),
    },
  },
  {
    name: 'Sérgio Dantas do Nascimento',
    emails: ['professorsergio.financas@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      ...bothPlantacao(5.0, 5.0, 7.0, 9.8),
    },
  },
  {
    name: 'Talita Rodrigues Felinto',
    emails: ['felintotalitarf@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 8.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-2': { av1: 9.5, av2: 10.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Hilário Bispo.', status_fechamento: 'fechado' },
      'disc-4': { av1: 9.0, av2: 7.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
    },
  },
  {
    name: 'Ari Carlos Vieira Junior',
    emails: ['aricarlosjunior@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.5) },
  },
  {
    name: 'Bismarck de Novaes Ferreira Junior',
    emails: ['bismarckjuniormqt@gmail.com'],
    grades: { ...bothPlantacao(5.0, 4.0, 8.0, 8.0) },
  },
  {
    name: 'Caio Dias Gracina',
    emails: ['caiogracina98@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 5.0, 6.9) },
  },
  {
    name: 'Caio Silva dos Santos',
    emails: ['caiosilvacllb@gmail.com'],
    grades: { ...bothPlantacao(5.0, 3.5, null, null) },
  },
  {
    name: 'Clara Soares de Almeida Araújo',
    emails: ['clarasaaraujo92@gmail.com'],
    grades: { ...bothPlantacao(5.0, 4.0, null, null) },
  },
  {
    name: 'Daniel Filipe Vieira de Oliveira',
    emails: ['dvieira.adv@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 10.0) },
  },
  {
    name: 'Edeildo Cardozo da Costa',
    emails: ['edeildocardozo10@gmail.com'],
    grades: { ...bothPlantacao(5.0, 3.0, 8.0, 8.0) },
  },
  {
    name: 'Edelson Amaral de Santana',
    emails: ['delamaral2021@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 7.0, 9.0) },
  },
  {
    name: 'Enilson dos Santos Lima Capistrano',
    emails: ['enilsonsantoslima@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 7.7) },
  },
  {
    name: 'Filipe Luiz de Araújo Silva',
    emails: ['filipeluizglobo@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.3) },
  },
  {
    name: 'Hélio da Silva Costa',
    emails: ['teologiahelio@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.3) },
  },
  {
    name: 'Henrique Murillo Vaz Pinto',
    emails: ['murilloh096@gmail.com'],
    grades: { ...bothPlantacao(5.0, 4.5, null, 5.0) },
  },
  {
    name: 'João Marcos Coelho Duarte',
    emails: ['joaomarcoscoelhoduarte@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 9.0, 10.0) },
  },
  {
    name: 'Jonas da Silva Vieira',
    emails: ['jns.vieira93@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.4) },
  },
  {
    name: 'Lenilson Ferreira Franco Junior',
    emails: ['juniorferreira545@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.4) },
  },
  {
    name: 'Luan Carvalho de Lima Reis',
    emails: ['carvalholuan846@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 10.0) },
  },
  {
    name: 'Lucas Cordeiro da Silva Ortega',
    emails: ['lcscordeiro3@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, null, null) },
  },
  {
    name: 'Lucas de Mendonça Guimarães',
    emails: ['lucasguimaraes.seven@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.0) },
  },
  {
    name: 'Luiz Cláudio Pereira',
    emails: ['pereiraclaudio1402@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.4) },
  },
  {
    name: 'Marcelo Sereno Gomes',
    emails: ['marcelosereno2013@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.0) },
  },
  {
    name: 'Marcio Reis Oliveira Rodrigues',
    emails: ['mroliveirarg@gmail.com'],
    grades: { ...bothPlantacao(5.0, 2.5, 6.5, 7.0) },
  },
  {
    name: 'Marcos Paulo do Carmo Nogueira',
    emails: ['mpcn56@gmail.com'],
    grades: { ...bothPlantacao(5.0, 4.0, null, 9.0) },
  },
  {
    name: 'Renata Oliveira Câmara Brandão de Souza',
    emails: ['camara.renata@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.5) },
  },
  {
    name: 'Uelinton Lima',
    emails: ['uelinton21@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, null, 7.5) },
  },
  {
    name: 'Vilson Soares De Carvalho',
    emails: ['vilsonsoares38@gmail.com'],
    grades: { ...bothPlantacao(5.0, 4.5, 7.0, 7.0) },
  },
  {
    name: 'Vivian Santana Lima',
    emails: ['vivian.teologiahermom@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 9.5, 9.4) },
  },
  {
    name: 'Wagner Augusto Dos Santos Costa',
    emails: ['wagneraugustodossantoscosta@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 8.5) },
  },
  {
    name: 'Wilson Nascimento da Costa Junior',
    emails: ['wilsonncjr1@gmail.com'],
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 8.9) },
  },
];

/**
 * Alunos presentes nos diários oficiais que ainda não possuem e-mail vinculado no LMS.
 */
export const UNMATCHED_OFFICIAL_GRADES_2026_2: Array<{
  name: string;
  grades: Record<string, GradeSeedEntry>;
}> = [
  {
    name: 'Antonio Marcos de Oliveira Miranda',
    grades: {
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 2, status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: null, faltas: 0, status_fechamento: 'aberto' },
      'disc-4': { av1: 0.0, av2: 0.0, faltas: 14, status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 3, status_fechamento: 'fechado' },
    },
  },
  {
    name: 'Jonathas Gabriel de Azeredo',
    grades: {
      'disc-2': { av1: 0.0, av2: 0.0, faltas: 13, status_fechamento: 'fechado' },
      'disc-3': { av1: 10.0, av2: null, faltas: 0, status_fechamento: 'aberto' },
      'disc-4': { av1: 0.0, av2: 0.0, faltas: 14, status_fechamento: 'fechado' },
    },
  },
  {
    name: 'Sérgio Bernardo Rodrigues Machado',
    grades: {
      'disc-2': { av1: 10.0, av2: 10.0, faltas: 0, status_fechamento: 'fechado' },
      ...bothPlantacao(5.0, 5.0, 10.0, 9.5),
    },
  },
  {
    name: 'André Nunes Amaral',
    grades: { ...bothPlantacao(5.0, 5.0, null, null) },
  },
  {
    name: 'Antonio Francisco Alves da Silva',
    grades: { ...bothPlantacao(5.0, 4.5, 10.0, 10.0) },
  },
  {
    name: 'Claudia Sousa Silva',
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.5) },
  },
  {
    name: 'João Francisco Neto',
    grades: { ...bothPlantacao(5.0, null, null, 7.5) },
  },
  {
    name: 'John Maycon de Jesus Soeiro',
    grades: { ...bothPlantacao(5.0, 4.0, 6.5, 7.0) },
  },
  {
    name: 'Leandro Ferreira',
    grades: { ...bothPlantacao(5.0, 5.0, 9.0, 8.5) },
  },
  {
    name: 'Ricardo do Nascimento',
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.0) },
  },
  {
    name: 'William Bruno da Silva Barros',
    grades: { ...bothPlantacao(5.0, 5.0, 10.0, 9.6) },
  },
  {
    name: 'Wilson Cerqueira Lima',
    grades: { ...bothPlantacao(5.0, null, 10.0, 8.7) },
  },
];

/**
 * Mapa indexado: student_email -> disciplina_id -> StudentGradeRecord
 */
export const OFFICIAL_GRADES_2026_2: Record<string, Record<string, StudentGradeRecord>> = (() => {
  const byEmail: Record<string, Record<string, StudentGradeRecord>> = {};
  for (const seed of STUDENT_SEEDS) {
    for (const rawEmail of seed.emails) {
      const email = rawEmail.toLowerCase().trim();
      if (!byEmail[email]) byEmail[email] = {};
      for (const [discId, g] of Object.entries(seed.grades)) {
        byEmail[email][discId] = {
          disciplina_id: discId,
          student_email: email,
          student_name: seed.name,
          av1: g.av1 ?? null,
          av2: g.av2 ?? null,
          trabalho: g.trabalho ?? null,
          recuperacao: null,
          faltas: Number(g.faltas || 0),
          observacoes: g.observacoes || '',
          status_fechamento: g.status_fechamento || 'aberto',
          updated_at: OFFICIAL_GRADES_RELEASE_ISO,
          updated_by: 'secretaria_oficial_2026_2',
        };
      }
    }
  }
  return byEmail;
})();

export function getOfficialGradesForStudent(
  studentEmail?: string
): Record<string, StudentGradeRecord> {
  if (!studentEmail) return {};
  const email = studentEmail.toLowerCase().trim();
  const entry = OFFICIAL_GRADES_2026_2[email];
  if (!entry) return {};
  const copy: Record<string, StudentGradeRecord> = {};
  for (const [discId, rec] of Object.entries(entry)) {
    copy[discId] = { ...rec };
  }
  return copy;
}

export function getOfficialGradesForDisciplina(
  disciplinaId?: string
): Record<string, StudentGradeRecord> {
  if (!disciplinaId) return {};
  const byStudent: Record<string, StudentGradeRecord> = {};
  for (const [email, discMap] of Object.entries(OFFICIAL_GRADES_2026_2)) {
    if (discMap[disciplinaId]) {
      byStudent[email] = { ...discMap[disciplinaId] };
    }
  }
  return byStudent;
}
