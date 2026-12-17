/**
 * Logica delle modalita' Chrono: 4 carte da mettere in ordine di valore, dalla minore alla maggiore.
 * Qui c'e' solo la parte senza schermate: scelta delle carte per difficolta', controllo dei tentativi, punti e aiuti.
 *
 * Due modalita' di gioco:
 * - `northsouth`: citta' da nord a sud (si ordina per latitudine, la piu' a nord e' la "minore");
 * - `measures`: montagne e vulcani per altezza, fiumi per lunghezza, laghi per superficie. Ogni round e' di un solo tipo,
 *   scelto in proporzione agli elementi ancora mai visti.
 *
 * La difficolta' e' la distanza tra una carta e la successiva, in ordine: in gradi di latitudine per le citta', in rapporto
 * (la piu' grande e' almeno x volte la precedente) per le misure. Due carte mai uguali: la soluzione e' sempre una sola.
 */
import { rand } from './rng';

export type ChronoLevel = 'veryEasy' | 'easy' | 'medium' | 'hard';
export const CHRONO_LEVELS: ChronoLevel[] = ['veryEasy', 'easy', 'medium', 'hard'];
/** Le due modalita' di gioco. */
export type ChronoMode = 'northsouth' | 'measures';
/** Il tipo di round: citta' (latitudine), altezza, lunghezza o superficie. */
export type ChronoKind = 'city' | 'height' | 'length' | 'area';

export const CHRONO_CARDS = 4;
/** Tentativi massimi in assoluto (livello difficile); gli altri livelli ne hanno 3, vedi `chronoMaxAttempts`. */
export const CHRONO_MAX_ATTEMPTS = 4;
/** Tentativi a disposizione in un round: 4 nel livello difficile, 3 negli altri. */
export const chronoMaxAttempts = (level: ChronoLevel): number => (level === 'hard' ? 4 : 3);
/** Punti di un round risolto al primo, secondo, terzo, quarto tentativo (il quarto esiste solo nel difficile). */
export const CHRONO_POINTS = [100, 70, 45, 25];

type Gap = { min: number; max: number };
type KindSpec = {
  /** true: la distanza e' un rapporto (successivo / precedente); false: una differenza. */
  ratio: boolean;
  gaps: Record<ChronoLevel, Gap>;
  /** Notorieta' minima (pagine Wikipedia) per livello. */
  minFame: Record<ChronoLevel, number>;
};

/** Citta': distanza in gradi di latitudine. Misure: rapporto tra una carta e la successiva. */
export const CHRONO_SPECS: Record<ChronoKind, KindSpec> = {
  city: {
    ratio: false,
    gaps: { veryEasy: { min: 6, max: 40 }, easy: { min: 3, max: 6 }, medium: { min: 1.5, max: 3 }, hard: { min: 0.5, max: 1.5 } },
    minFame: { veryEasy: 100, easy: 80, medium: 60, hard: 40 },
  },
  height: {
    ratio: true,
    gaps: { veryEasy: { min: 2.5, max: 40 }, easy: { min: 1.6, max: 2.5 }, medium: { min: 1.25, max: 1.6 }, hard: { min: 1.1, max: 1.25 } },
    minFame: { veryEasy: 70, easy: 50, medium: 30, hard: 30 },
  },
  length: {
    ratio: true,
    gaps: { veryEasy: { min: 2.5, max: 40 }, easy: { min: 1.6, max: 2.5 }, medium: { min: 1.25, max: 1.6 }, hard: { min: 1.1, max: 1.25 } },
    minFame: { veryEasy: 70, easy: 50, medium: 30, hard: 30 },
  },
  area: {
    ratio: true,
    gaps: { veryEasy: { min: 2.5, max: 40 }, easy: { min: 1.6, max: 2.5 }, medium: { min: 1.25, max: 1.6 }, hard: { min: 1.1, max: 1.25 } },
    minFame: { veryEasy: 70, easy: 50, medium: 30, hard: 30 },
  },
};
const ATTEMPTS_PER_ROUND = 80;

/** Una carta: un codice, il valore con cui si ordina (citta': meno la latitudine) e la notorieta'. */
export type ChronoEntry = { id: string; value: number; fame: number };
export type ChronoRound = {
  kind: ChronoKind;
  level: ChronoLevel;
  /** Le carte nell'ordine in cui si mostrano (mai gia' quello giusto). */
  cards: ChronoEntry[];
  /** I codici nell'ordine giusto, dalla carta minore. */
  solution: string[];
};

/** Tutti gli elementi di una modalita', divisi per tipo. */
export type ChronoSources = Partial<Record<ChronoKind, ChronoEntry[]>>;

/** Le carte possibili per un livello: abbastanza note per quel livello e senza codici ripetuti. */
export function chronoPool(entries: ChronoEntry[], kind: ChronoKind, level: ChronoLevel): ChronoEntry[] {
  const minFame = CHRONO_SPECS[kind].minFame[level];
  const ratio = CHRONO_SPECS[kind].ratio;
  const seen = new Set<string>();
  const out: ChronoEntry[] = [];
  for (const entry of entries) {
    if (entry.fame < minFame || seen.has(entry.id) || !Number.isFinite(entry.value) || (ratio && entry.value <= 0)) continue;
    seen.add(entry.id);
    out.push(entry);
  }
  return out;
}

const shuffle = <T,>(items: T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** Primo indice con valore >= `value` in un elenco ordinato per valore. */
function lowerBound(sorted: ChronoEntry[], value: number): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid].value < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Primo indice con valore > `value`. */
function upperBound(sorted: ChronoEntry[], value: number): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid].value <= value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Un round: 4 carte con distanze tra un valore e il successivo nella fascia del livello. `exclude` sono codici da non usare
 * (gia' usciti). Restituisce null solo se con quei dati non si riesce a comporne nessuno.
 */
export function createChronoRound(pool: ChronoEntry[], kind: ChronoKind, level: ChronoLevel, exclude?: ReadonlySet<string>): ChronoRound | null {
  const usable = pool.filter((entry) => !exclude?.has(entry.id)).sort((a, b) => a.value - b.value || (a.id < b.id ? -1 : 1));
  if (usable.length < CHRONO_CARDS) return null;
  const spec = CHRONO_SPECS[kind];
  const { min, max } = spec.gaps[level];

  for (let attempt = 0; attempt < ATTEMPTS_PER_ROUND; attempt += 1) {
    const chain = [usable[Math.floor(rand() * usable.length)]];
    while (chain.length < CHRONO_CARDS) {
      const last = chain[chain.length - 1];
      const from = lowerBound(usable, spec.ratio ? last.value * min : last.value + min);
      const to = upperBound(usable, spec.ratio ? last.value * max : last.value + max);
      if (to <= from) break;
      chain.push(usable[from + Math.floor(rand() * (to - from))]);
    }
    if (chain.length < CHRONO_CARDS) continue;
    const solution = chain.map((entry) => entry.id);
    let cards = shuffle(chain);
    while (cards.every((card, i) => card.id === solution[i])) cards = shuffle(chain);
    return { kind, level, cards, solution };
  }
  return null;
}

/** Quante domande ha una partita e quante di ogni livello: mai tutte facili o tutte difficili. */
export const CHRONO_GAME_LENGTH = 10;
export const CHRONO_MIX: Record<ChronoLevel, number> = { veryEasy: 2, easy: 3, medium: 3, hard: 2 };

/** Tipo di round in proporzione agli elementi ancora disponibili (cosi' i tipi piu' ricchi escono piu' spesso). */
function pickKind(available: { kind: ChronoKind; count: number }[]): ChronoKind | null {
  const total = available.reduce((sum, item) => sum + item.count, 0);
  if (total <= 0) return null;
  let roll = rand() * total;
  for (const item of available) {
    roll -= item.count;
    if (roll < 0) return item.kind;
  }
  return available[available.length - 1].kind;
}

/**
 * Una partita di 10 round: livelli mescolati secondo CHRONO_MIX, in ordine casuale, senza mai ripetere una carta nella stessa
 * partita. `exclude` sono codici da evitare (per esempio quelli visti di recente).
 * Se un livello non riesce a comporre un round se ne prova un altro, cosi' la partita ha sempre 10 round se i dati bastano.
 */
export function createChronoGame(sources: ChronoSources, exclude?: ReadonlySet<string>): ChronoRound[] {
  const kinds = (Object.keys(sources) as ChronoKind[]).filter((kind) => (sources[kind]?.length ?? 0) > 0);
  const levels = shuffle(CHRONO_LEVELS.flatMap((level) => Array<ChronoLevel>(CHRONO_MIX[level]).fill(level)));
  const pools = new Map<string, ChronoEntry[]>();
  for (const kind of kinds) for (const level of CHRONO_LEVELS) pools.set(`${kind}:${level}`, chronoPool(sources[kind] ?? [], kind, level));
  const used = new Set<string>(exclude ?? []);
  const rounds: ChronoRound[] = [];

  for (const wanted of levels) {
    // Prima il livello voluto, poi gli altri dal piu' vicino.
    const order = [wanted, ...CHRONO_LEVELS.filter((l) => l !== wanted).sort((a, b) => Math.abs(CHRONO_LEVELS.indexOf(a) - CHRONO_LEVELS.indexOf(wanted)) - Math.abs(CHRONO_LEVELS.indexOf(b) - CHRONO_LEVELS.indexOf(wanted)))];
    let built: ChronoRound | null = null;
    for (const level of order) {
      // Il tipo si sceglie tra quelli che hanno ancora elementi; se non riesce a comporre un round si prova un altro.
      const open = kinds.map((kind) => ({ kind, count: (pools.get(`${kind}:${level}`) ?? []).filter((entry) => !used.has(entry.id)).length }));
      while (!built) {
        const kind = pickKind(open);
        if (!kind) break;
        built = createChronoRound(pools.get(`${kind}:${level}`) ?? [], kind, level, used);
        if (!built) open.find((item) => item.kind === kind)!.count = 0;
      }
      if (built) break;
    }
    if (!built) continue;
    built.solution.forEach((id) => used.add(id));
    rounds.push(built);
  }
  return rounds;
}

export type ChronoCheck = {
  /** Per ogni posizione del tentativo: la carta e' quella giusta per quel posto. */
  correct: boolean[];
  /** Tutte e 4 al posto giusto. */
  solved: boolean;
};

/** Confronta un ordine (codici, dalla carta minore) con la soluzione: le carte al posto giusto restano bloccate. */
export function checkChronoGuess(solution: string[], guess: string[]): ChronoCheck {
  const correct = solution.map((id, i) => guess[i] === id);
  return { correct, solved: guess.length === solution.length && correct.every(Boolean) };
}

/** Punti di un round risolto al tentativo `attempt` (da 1 a 4); 0 se non risolto o oltre i tentativi. */
export function chronoPoints(attempt: number): number {
  return Number.isInteger(attempt) && attempt >= 1 && attempt <= CHRONO_MAX_ATTEMPTS ? CHRONO_POINTS[attempt - 1] : 0;
}

/** Un round conta come "corretto" se risolto entro i tentativi. */
export const chronoCountsAsCorrect = (solvedAtAttempt: number | null): boolean => solvedAtAttempt !== null && solvedAtAttempt >= 1 && solvedAtAttempt <= CHRONO_MAX_ATTEMPTS;

/** Aiuto 50/50: due carte (a caso) di cui mostrare il valore. */
export function pickChronoReveal(round: ChronoRound, count = 2): string[] {
  return shuffle(round.cards).slice(0, count).map((card) => card.id);
}

/** Aiuto Risposta: una carta non ancora al posto giusto, con la sua posizione, da bloccare. Null se sono tutte a posto. */
export function pickChronoLock(round: ChronoRound, current: string[]): { position: number; id: string } | null {
  const wrong = round.solution.map((id, position) => ({ id, position })).filter(({ id, position }) => current[position] !== id);
  return wrong.length ? wrong[Math.floor(rand() * wrong.length)] : null;
}
