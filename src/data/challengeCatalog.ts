import type { SupportedLocale } from '../i18n/locales';
import type { DailyChallenge, Localized, Mission, MissionIcon, MissionMetric, QuizMode } from './challenges';

/**
 * Catalogue of daily challenges and weekly missions.
 * The challenge of the day and the missions of the week are picked from this catalogue
 * by the date alone, so every player sees the same ones and nothing has to be updated by hand.
 * To add a challenge, add a line to DAILY_TEMPLATES / WEEKLY_TEMPLATES.
 * Rewards must stay between 1 and 100 XP (firestore.rules).
 */

const LOCALES: SupportedLocale[] = ['it', 'en', 'es', 'fr', 'de'];
const forEachLocale = (fn: (l: SupportedLocale) => string): Localized => Object.fromEntries(LOCALES.map((l) => [l, fn(l)])) as Localized;

// ---------------------------------------------------------------------------
// Conditions
// ---------------------------------------------------------------------------
export type ChallengeCondition = { minCorrect?: number; minPoints?: number; noHints?: boolean };
export type RoundOutcome = { correctAnswers: number; points: number; hintsUsed: number };

export function meetsCondition(c: ChallengeCondition, r: RoundOutcome): boolean {
  return (c.minCorrect == null || r.correctAnswers >= c.minCorrect)
    && (c.minPoints == null || r.points >= c.minPoints)
    && (!c.noHints || r.hintsUsed === 0);
}

const CONDITION_TEXT = {
  correct: {
    it: (n: number) => `Almeno ${n} risposte corrette`, en: (n: number) => `At least ${n} correct answers`,
    es: (n: number) => `Al menos ${n} respuestas correctas`, fr: (n: number) => `Au moins ${n} bonnes réponses`,
    de: (n: number) => `Mindestens ${n} richtige Antworten`,
  },
  perfect: { it: 'Round perfetto: 10 su 10', en: 'Perfect round: 10 out of 10', es: 'Ronda perfecta: 10 de 10', fr: 'Manche parfaite : 10 sur 10', de: 'Perfekte Runde: 10 von 10' },
  points: {
    it: (n: number) => `Almeno ${n} punti`, en: (n: number) => `At least ${n} points`, es: (n: number) => `Al menos ${n} puntos`,
    fr: (n: number) => `Au moins ${n} points`, de: (n: number) => `Mindestens ${n} Punkte`,
  },
  noHints: { it: 'Senza aiuti', en: 'No hints', es: 'Sin ayudas', fr: 'Sans aides', de: 'Ohne Hilfen' },
} as const;

export function conditionText(c: ChallengeCondition, locale: SupportedLocale): string {
  const parts: string[] = [];
  if (c.minCorrect != null) parts.push(c.minCorrect >= 10 ? CONDITION_TEXT.perfect[locale] : CONDITION_TEXT.correct[locale](c.minCorrect));
  if (c.minPoints != null) parts.push(CONDITION_TEXT.points[locale](c.minPoints));
  if (c.noHints) parts.push(CONDITION_TEXT.noHints[locale]);
  return parts.join(' · ');
}

const SHORT_TEXT = {
  correct: { it: (n: number) => `${n}+ corrette`, en: (n: number) => `${n}+ correct`, es: (n: number) => `${n}+ aciertos`, fr: (n: number) => `${n}+ bonnes`, de: (n: number) => `${n}+ richtige` },
  points: { it: (n: number) => `${n}+ punti`, en: (n: number) => `${n}+ pts`, es: (n: number) => `${n}+ pts`, fr: (n: number) => `${n}+ pts`, de: (n: number) => `${n}+ Pkt.` },
} as const;

/** Compact version of conditionText for one-line spots. */
export function conditionTextShort(c: ChallengeCondition, locale: SupportedLocale): string {
  const parts: string[] = [];
  if (c.minCorrect != null) parts.push(c.minCorrect >= 10 ? '10/10' : SHORT_TEXT.correct[locale](c.minCorrect));
  if (c.minPoints != null) parts.push(SHORT_TEXT.points[locale](c.minPoints));
  if (c.noHints) parts.push(CONDITION_TEXT.noHints[locale]);
  return parts.join(' · ');
}

// ---------------------------------------------------------------------------
// Daily challenges
// ---------------------------------------------------------------------------
export type DailyTemplate = { id: string; mode: QuizMode; condition: ChallengeCondition; rewardXp: number };

/** Premi della sfida del giorno per livello di difficolta (restano sotto il terzo posto del torneo settimanale, 50 XP). */
export const DAILY_REWARD_XP = { easy: 15, medium: 20, hard: 25 } as const;

export const DAILY_TEMPLATES: DailyTemplate[] = [
  { id: 'city-7', mode: 'city', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'city-5-nohints', mode: 'city', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'city-9', mode: 'city', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'monument-7', mode: 'monument', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'monument-5-nohints', mode: 'monument', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'monument-9', mode: 'monument', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'region-7', mode: 'region', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'region-5-nohints', mode: 'region', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'region-9', mode: 'region', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'nature-7', mode: 'nature', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'nature-5-nohints', mode: 'nature', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'nature-9', mode: 'nature', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'city-points', mode: 'city', condition: { minCorrect: 6, minPoints: 900 }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'monument-perfect', mode: 'monument', condition: { minCorrect: 10 }, rewardXp: DAILY_REWARD_XP.hard },
];

const DAILY_TITLES: Record<QuizMode, Localized> = {
  city: { it: 'Indovina la città', en: 'Guess the city', es: 'Adivina la ciudad', fr: 'Devine la ville', de: 'Errate die Stadt' },
  monument: { it: 'Riconosci i monumenti', en: 'Spot the landmarks', es: 'Reconoce los monumentos', fr: 'Reconnais les monuments', de: 'Erkenne die Bauwerke' },
  region: { it: 'Indovina la regione', en: 'Guess the region', es: 'Adivina la región', fr: 'Devine la région', de: 'Errate die Region' },
  nature: { it: 'Indovina il luogo naturale', en: 'Guess the natural place', es: 'Adivina el lugar natural', fr: 'Devine le site naturel', de: 'Errate den Naturort' },
};

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function dayBefore(dayKey: string): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const date = new Date(y, m - 1, d - 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The daily challenge for a day ("YYYY-MM-DD"): never the same two days in a row. */
export function pickDailyTemplate(dayKey: string): DailyTemplate {
  const n = DAILY_TEMPLATES.length;
  let index = hash(`daily:${dayKey}`) % n;
  if (index === hash(`daily:${dayBefore(dayKey)}`) % n) index = (index + 1) % n;
  return DAILY_TEMPLATES[index];
}

export function buildDailyChallenge(template: DailyTemplate, done: boolean): DailyChallenge {
  return {
    title: DAILY_TITLES[template.mode],
    subtitle: forEachLocale((l) => conditionText(template.condition, l)),
    subtitleShort: forEachLocale((l) => conditionTextShort(template.condition, l)),
    rewardXp: template.rewardXp,
    progress: { current: done ? 1 : 0, total: 1 },
    mode: template.mode,
  };
}

// ---------------------------------------------------------------------------
// Weekly missions
// ---------------------------------------------------------------------------
type WeeklyTemplate = { metric: MissionMetric; target: number; rewardXp: number; mode?: QuizMode };

/** One mission is picked from each group every week, so the three missions are always different in kind. */
const WEEKLY_GROUPS: WeeklyTemplate[][] = [
  [ // volume
    { metric: 'quizzes', target: 5, rewardXp: 30 },
    { metric: 'quizzes', target: 8, rewardXp: 50 },
    { metric: 'correctAnswers', target: 25, rewardXp: 30 },
    { metric: 'correctAnswers', target: 40, rewardXp: 50 },
  ],
  [ // one mode
    { metric: 'cityCorrect', target: 15, rewardXp: 30, mode: 'city' },
    { metric: 'monumentCorrect', target: 12, rewardXp: 30, mode: 'monument' },
    { metric: 'regionCorrect', target: 12, rewardXp: 30, mode: 'region' },
    { metric: 'natureCorrect', target: 12, rewardXp: 30, mode: 'nature' },
  ],
  [ // skill
    { metric: 'goodRounds', target: 3, rewardXp: 40 },
    { metric: 'perfectRounds', target: 1, rewardXp: 60 },
    { metric: 'distinctModes', target: 3, rewardXp: 40 },
    { metric: 'noHintRounds', target: 2, rewardXp: 40 },
  ],
];

const METRIC_INFO: Record<MissionMetric, { icon: MissionIcon; title: Localized; text: (l: SupportedLocale, n: number) => string }> = {
  quizzes: {
    icon: 'trophy', title: { it: 'Quiz Master', en: 'Quiz Master', es: 'Maestro del quiz', fr: 'Maître du quiz', de: 'Quiz-Meister' },
    text: (l, n) => ({ it: `Completa ${n} quiz`, en: `Complete ${n} quizzes`, es: `Completa ${n} quiz`, fr: `Termine ${n} quiz`, de: `Schließe ${n} Quiz ab` })[l],
  },
  correctAnswers: {
    icon: 'fire', title: { it: 'Sempre in viaggio', en: 'Always on the road', es: 'Siempre de viaje', fr: 'Toujours en voyage', de: 'Immer unterwegs' },
    text: (l, n) => ({ it: `${n} risposte corrette`, en: `${n} correct answers`, es: `${n} respuestas correctas`, fr: `${n} bonnes réponses`, de: `${n} richtige Antworten` })[l],
  },
  cityCorrect: {
    icon: 'scout', title: { it: 'Giro delle città', en: 'City Tour', es: 'Gira de ciudades', fr: 'Tour des villes', de: 'Städtereise' },
    text: (l, n) => ({ it: `Riconosci ${n} città`, en: `Spot ${n} cities`, es: `Reconoce ${n} ciudades`, fr: `Reconnais ${n} villes`, de: `Erkenne ${n} Städte` })[l],
  },
  monumentCorrect: {
    icon: 'trophy', title: { it: 'Occhio da guida', en: 'Guide’s Eye', es: 'Ojo de guía', fr: 'Œil de guide', de: 'Reiseführer-Blick' },
    text: (l, n) => ({ it: `Riconosci ${n} monumenti`, en: `Spot ${n} landmarks`, es: `Reconoce ${n} monumentos`, fr: `Reconnais ${n} monuments`, de: `Erkenne ${n} Bauwerke` })[l],
  },
  regionCorrect: {
    icon: 'fire', title: { it: 'Esploratore', en: 'Explorer', es: 'Explorador', fr: 'Explorateur', de: 'Entdecker' },
    text: (l, n) => ({ it: `Riconosci ${n} regioni`, en: `Spot ${n} regions`, es: `Reconoce ${n} regiones`, fr: `Reconnais ${n} régions`, de: `Erkenne ${n} Regionen` })[l],
  },
  natureCorrect: {
    icon: 'scout', title: { it: 'Occhio da esploratore', en: 'Nature Scout', es: 'Ojo de explorador', fr: 'Œil d’explorateur', de: 'Natur-Entdecker' },
    text: (l, n) => ({ it: `Riconosci ${n} luoghi naturali`, en: `Spot ${n} natural places`, es: `Reconoce ${n} lugares naturales`, fr: `Reconnais ${n} sites naturels`, de: `Erkenne ${n} Naturorte` })[l],
  },
  goodRounds: {
    icon: 'trophy', title: { it: 'Round solidi', en: 'Solid Rounds', es: 'Rondas sólidas', fr: 'Manches solides', de: 'Starke Runden' },
    text: (l, n) => ({ it: `${n} round da 7+ corrette`, en: `${n} rounds with 7+ correct`, es: `${n} rondas con 7+ aciertos`, fr: `${n} manches à 7+ bonnes`, de: `${n} Runden mit 7+ richtigen` })[l],
  },
  perfectRounds: {
    icon: 'fire', title: { it: 'Perfezionista', en: 'Perfectionist', es: 'Perfeccionista', fr: 'Perfectionniste', de: 'Perfektionist' },
    text: (l, n) => ({ it: `${n} round perfetto (10/10)`, en: `${n} perfect round (10/10)`, es: `${n} ronda perfecta (10/10)`, fr: `${n} manche parfaite (10/10)`, de: `${n} perfekte Runde (10/10)` })[l],
  },
  distinctModes: {
    icon: 'scout', title: { it: 'Giocatore completo', en: 'All-rounder', es: 'Jugador completo', fr: 'Joueur complet', de: 'Allrounder' },
    text: (l, n) => ({ it: `Gioca ${n} modalità diverse`, en: `Play ${n} different modes`, es: `Juega ${n} modos distintos`, fr: `Joue ${n} modes différents`, de: `Spiele ${n} Modi` })[l],
  },
  noHintRounds: {
    icon: 'trophy', title: { it: 'Senza rete', en: 'No safety net', es: 'Sin red', fr: 'Sans filet', de: 'Ohne Netz' },
    text: (l, n) => ({ it: `${n} round senza aiuti`, en: `${n} rounds, no hints`, es: `${n} rondas sin ayudas`, fr: `${n} manches sans aides`, de: `${n} Runden ohne Hilfen` })[l],
  },
};

/** Missions of the week identified by its Monday ("YYYY-MM-DD"). `current` is filled in by the caller. */
export function pickWeeklyMissions(week: string): Mission[] {
  return WEEKLY_GROUPS.map((group, g) => {
    const template = group[hash(`weekly:${week}:${g}`) % group.length];
    const info = METRIC_INFO[template.metric];
    return {
      id: `${template.metric.toLowerCase()}-${template.target}`,
      title: info.title,
      description: forEachLocale((l) => info.text(l, template.target)),
      current: 0,
      target: template.target,
      rewardXp: template.rewardXp,
      icon: info.icon,
      metric: template.metric,
      mode: template.mode,
      accent: g === 1 ? 'green' : 'yellow',
    } satisfies Mission;
  });
}
