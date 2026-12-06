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
 */

export const OFFICIAL_GRADES_RELEASE_ISO = '2026-12-06T19:55:00.000Z';

type GradeSeedEntry = {
  av1?: number | null;
  av2?: number | null;
  faltas?: number;
  observacoes?: string;
  status_fechamento?: 'aberto' | 'fechado';
};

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
    },
  },
  {
    name: 'Dijair Martins de Oliveira',
    emails: ['dijairoliveira12@gmail.com', 'dijarioliveira12@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 10.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
      'disc-4': { av1: 7.0, av2: 7.0, faltas: 1, observacoes: 'Diário oficial 2026.2 — Profº Cleiton Barbirato.', status_fechamento: 'fechado' },
      'disc-5': { av1: 10.0, av2: 10.0, faltas: 0, observacoes: 'Diário oficial 2026.2 — Profª Karoline Evangelista Paz.', status_fechamento: 'fechado' },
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
    },
  },
  {
    name: 'Sérgio Dantas do Nascimento',
    emails: ['professorsergio.financas@gmail.com'],
    grades: {
      'disc-1': { av1: null, av2: 9.0, faltas: 0, observacoes: 'AV2 lançada (Formulário oficial 24/11/2026). AV1 pendente de lançamento docente.', status_fechamento: 'aberto' },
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
    },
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
          trabalho: null,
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
