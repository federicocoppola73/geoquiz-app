/**
 * Dati geografici (repository geoquiz-data): voci con chiavi corte, espansione, testi degli indizi, risposte sbagliate e giri di domande.
 * Le voci sono città, monumenti e regioni; i nomi stanno nell'ordine [en, it, es, fr, de] e un nome vuoto vale l'inglese.
 */
import type { SupportedLocale } from '../i18n/locales';
import { GEO_BC, GEO_CLUE, GEO_CONTINENT } from '../i18n/geoCopy';
import { PEOPLE_MIX, TIER_POINTS } from './fameMix';
import { rand } from './rng';
import { pickUnseen } from '../services/seenItems';

export type GeoKind = 'city' | 'monument' | 'region';
export type RawGeo = {
  i: string; l: number; n: string[]; p: string; pos?: [number, number];
  pop?: number; f?: number; alt?: number; sup?: number; r?: string[]; m?: string[];
  a?: number; arch?: string[]; st?: string[]; h?: number; len?: number; dove?: string[]; reg?: string[]; u?: number;
  cap?: string[]; cod?: string;
  /** Tipologia del monumento (ponte, chiesa, castello...): codice Wikidata, il nome sta in `nomi`. */
  t?: string;
};
export type GeoNames = { nomi: Record<string, string[]>; paesi: Record<string, { c: string; k: string }> };
export type GeoItem = RawGeo & { id: string; kind: GeoKind; tier: 0 | 1 | 2; points: number; clueCount: number };
export type GeoDataset = { items: Record<GeoKind, GeoItem[]>; byId: Record<GeoKind, Map<string, GeoItem>>; names: GeoNames };
export type GeoClue = { icon: string; label: string; value: string };

export const GEO_ROUND_LENGTH = 10;
export const GEO_OPTIONS = 6;
const BASE_POINTS = 100;
const MAX_PER_COUNTRY = 2;
/** Indizi minimi perche' una voce possa uscire: i monumenti con pochi dati sono troppo difficili (6 = tipologia + almeno 5 dati). */
const MIN_CLUES: Record<GeoKind, number> = { city: 3, monument: 6, region: 3 };
const LANG_INDEX: Record<SupportedLocale, number> = { en: 0, it: 1, es: 2, fr: 3, de: 4 };

const shuffle = <T,>(items: T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const pickName = (names: string[] | undefined, locale: SupportedLocale): string => (names ? names[LANG_INDEX[locale]] || names[0] || '' : '');
export const nameOfRef = (names: GeoNames, id: string, locale: SupportedLocale): string => pickName(names.nomi[id], locale);

export function flagOf(names: GeoNames, countryId: string): string {
  const code = names.paesi[countryId]?.c;
  if (!code || !/^[A-Z]{2}$/.test(code)) return '';
  return String.fromCodePoint(...[...code].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
}

const fmtNumber = (value: number, locale: SupportedLocale, digits = 0): string => {
  try { return value.toLocaleString(locale, { maximumFractionDigits: digits }); } catch { return String(Math.round(value)); }
};
const fmtYear = (year: number, locale: SupportedLocale): string => (year < 0 ? `${-year} ${GEO_BC[locale]}` : String(year));
const fmtArea = (km2: number, locale: SupportedLocale): string => `${fmtNumber(km2, locale, km2 < 100 ? 1 : 0)} km²`;
const fmtLength = (meters: number, locale: SupportedLocale): string => (meters >= 2000 ? `${fmtNumber(meters / 1000, locale, 1)} km` : `${fmtNumber(meters, locale, 0)} m`);

/** Gli indizi dal piu' difficile al piu' facile; quelli senza dato nella voce non ci sono (il paese e' fra gli ultimi; per le regioni l'ultimo e' il capoluogo). */
export function getGeoClues(item: GeoItem, data: GeoDataset, locale: SupportedLocale): GeoClue[] {
  const { names } = data;
  const nm = (id: string) => nameOfRef(names, id, locale);
  const list = (ids: string[] | undefined, skip?: string) => (ids ?? []).filter((id) => id !== skip).map(nm).filter(Boolean).join(' / ');
  const country = `${flagOf(names, item.p)} ${nm(item.p)}`.trim();
  const clues: GeoClue[] = [];
  const add = (icon: string, label: string, value: string | undefined) => { if (value) clues.push({ icon, label, value }); };
  if (item.kind === 'city') {
    if (item.f !== undefined) add('📅', GEO_CLUE.founded[locale], fmtYear(item.f, locale));
    if (item.pop !== undefined) add('👥', GEO_CLUE.population[locale], fmtNumber(item.pop, locale));
    if (item.sup !== undefined) add('📐', GEO_CLUE.area[locale], fmtArea(item.sup, locale));
    if (item.alt !== undefined) add('⛰️', GEO_CLUE.altitude[locale], `${fmtNumber(item.alt, locale)} m`);
    add('📍', GEO_CLUE.region[locale], list(item.r, item.p));
    add('🌍', GEO_CLUE.country[locale], country);
  } else if (item.kind === 'monument') {
    if (item.a !== undefined) add('📅', GEO_CLUE.built[locale], fmtYear(item.a, locale));
    add('✏️', GEO_CLUE.architect[locale], list(item.arch));
    if (item.h !== undefined) add('📏', GEO_CLUE.height[locale], `${fmtNumber(item.h, locale)} m`);
    else if (item.len !== undefined) add('📏', GEO_CLUE.length[locale], fmtLength(item.len, locale));
    if (item.t) add('🏛️', GEO_CLUE.kind[locale], nm(item.t));
    add('📍', GEO_CLUE.zone[locale], list(item.reg, item.p));
    add('🌍', GEO_CLUE.country[locale], country);
    add('🏙️', GEO_CLUE.place[locale], list(item.dove));
  } else {
    if (item.pop !== undefined) add('👥', GEO_CLUE.population[locale], fmtNumber(item.pop, locale));
    if (item.sup !== undefined) add('📐', GEO_CLUE.area[locale], fmtArea(item.sup, locale));
    const continent = GEO_CONTINENT[names.paesi[item.p]?.k ?? '']?.[locale];
    add('🧭', GEO_CLUE.continent[locale], continent);
    add('🌍', GEO_CLUE.country[locale], country);
    add('🏛️', GEO_CLUE.capital[locale], list(item.cap));
  }
  return clues;
}

/** Moltiplicatori dei punti per numero di indizio svelato (sempre un valore per ogni indizio). */
export function clueMultipliers(count: number): number[] {
  if (count >= 6) return [1, 0.8, 0.6, 0.45, 0.3, 0.2];
  if (count === 5) return [1, 0.8, 0.6, 0.4, 0.2];
  if (count === 4) return [1, 0.75, 0.5, 0.25];
  return [1, 0.6, 0.3];
}

/** Costruisce i dati usabili dai file scaricati: fasce di notorieta' per gruppo e numero di indizi di ogni voce. */
export function buildGeoDataset(files: { citta: RawGeo[]; monumenti: RawGeo[]; regioni: RawGeo[]; nomi: GeoNames }): GeoDataset {
  const make = (kind: GeoKind, raw: RawGeo[]): GeoItem[] => {
    const base = raw.map((r) => ({ ...r, id: r.i, kind, tier: 1 as 0 | 1 | 2, points: BASE_POINTS, clueCount: 0 }));
    // Le voci sono moltissime e per lo piu' poco note: "facili" solo il 10% piu' noto (pagine Wikipedia), "medie" fino al 40%.
    const sorted = base.map((item) => item.l).sort((a, b) => b - a);
    const high = sorted[Math.floor(sorted.length * 0.1)] ?? Infinity;
    const mid = sorted[Math.floor(sorted.length * 0.4)] ?? Infinity;
    base.forEach((item) => {
      item.tier = item.l > high ? 0 : item.l > mid ? 1 : 2;
      item.points = Math.round(BASE_POINTS * TIER_POINTS[item.tier]);
    });
    return base;
  };
  const items = { city: make('city', files.citta), monument: make('monument', files.monumenti), region: make('region', files.regioni) };
  const data: GeoDataset = {
    items,
    byId: { city: new Map(), monument: new Map(), region: new Map() },
    names: files.nomi,
  };
  (Object.keys(items) as GeoKind[]).forEach((kind) => {
    items[kind].forEach((item) => { data.byId[kind].set(item.id, item); item.clueCount = getGeoClues(item, data, 'en').length; });
  });
  return data;
}

const normalName = (item: GeoItem): string => (item.n[0] ?? '').trim().toLowerCase();
const nameKeys = (item: GeoItem): string[] => item.n.filter(Boolean).map((n) => n.trim().toLowerCase());

/** Risposte sbagliate: voci dello stesso tipo, prima dello stesso paese e della stessa fascia, poi dello stesso continente; mai due con lo stesso nome. */
export function pickGeoDistractors(item: GeoItem, data: GeoDataset): GeoItem[] {
  const pool = data.items[item.kind];
  const continentOf = (it: GeoItem) => data.names.paesi[it.p]?.k;
  const continent = continentOf(item);
  const chosen: GeoItem[] = [];
  const used = new Set<string>(nameKeys(item));
  const add = (candidates: GeoItem[], max: number) => {
    let added = 0;
    for (const candidate of shuffle(candidates)) {
      if (chosen.length >= GEO_OPTIONS - 1 || added >= max) return;
      if (candidate.id === item.id || nameKeys(candidate).some((key) => used.has(key))) continue;
      nameKeys(candidate).forEach((key) => used.add(key));
      chosen.push(candidate);
      added += 1;
    }
  };
  const near = (c: GeoItem) => Math.abs(c.tier - item.tier) <= 1;
  add(pool.filter((c) => c.p === item.p && near(c)), 2);
  add(pool.filter((c) => continentOf(c) === continent && c.p !== item.p && near(c)), 3);
  add(pool.filter((c) => continentOf(c) === continent && near(c)), GEO_OPTIONS);
  add(pool.filter(near), GEO_OPTIONS);
  add(pool, GEO_OPTIONS);
  return chosen;
}

export type GeoQuestion = { item: GeoItem; options: GeoItem[] };

/** Un giro di 10 domande: fasce dosate, al massimo 2 voci per paese, mai due voci con lo stesso nome. */
export function createGeoRound(kind: GeoKind, data: GeoDataset): GeoQuestion[] {
  // Finche' i dati scaricati non hanno la tipologia dei monumenti manca un indizio: la soglia scende di uno.
  const minClues = MIN_CLUES[kind] - (kind === 'monument' && !data.items.monument.some((item) => item.t) ? 1 : 0);
  const usable = data.items[kind].filter((item) => item.clueCount >= minClues);
  const quotas = PEOPLE_MIX.flatMap((share, tier) => Array<number>(Math.round(share * GEO_ROUND_LENGTH)).fill(tier)).slice(0, GEO_ROUND_LENGTH);
  while (quotas.length < GEO_ROUND_LENGTH) quotas.push(0);
  const perCountry = new Map<string, number>();
  const names = new Set<string>();
  const round: GeoItem[] = [];
  for (const tier of shuffle(quotas)) {
    const free = (item: GeoItem) => (perCountry.get(item.p) ?? 0) < MAX_PER_COUNTRY && !names.has(normalName(item));
    let pool = usable.filter((item) => item.tier === tier && free(item));
    if (pool.length === 0) pool = usable.filter(free);
    const [pick] = pickUnseen(kind, pool, 1, shuffle);
    if (!pick) continue;
    perCountry.set(pick.p, (perCountry.get(pick.p) ?? 0) + 1);
    names.add(normalName(pick));
    round.push(pick);
  }
  return round.map((item) => ({ item, options: shuffle([item, ...pickGeoDistractors(item, data)]) }));
}
