/**
 * Chrono: 4 carte da mettere in ordine, 10 round per partita, 4 tentativi per round.
 * - Chrono North-South: citta' da nord a sud (per latitudine).
 * - Chrono Measures: montagne e vulcani per altezza, fiumi per lunghezza, laghi per superficie (un tipo per round).
 * Si toccano le carte dalla minore alla maggiore; dopo "Conferma" le carte al posto giusto restano bloccate.
 * La logica (scelta delle carte, controllo, punti) e' in utils/chronology.ts.
 * A fine partita il risultato si salva come gli altri quiz (modalita' chrono-northsouth, chrono-measures): XP, punti, statistiche e badge.
 * Le modalita' Chrono restano fuori dai tornei weekend e settimanale.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FeedbackCard, KCard, QuizFrame, QuizResult, YellowButton } from '../components/kk/quiz';
import { KText, ScreenHeaderBack } from '../components/kk/parts';
import QuizCountdown from '../components/QuizCountdown';
import QuizHelpControls from '../components/QuizHelpControls';
import { kk, fonts, useS } from '../theme/kk';
import { kkCopy } from '../i18n/kkCopy';
import { CHRONO_KIND, CHRONO_LEVEL, CHRONO_TEXT } from '../i18n/chronoCopy';
import { GEO_NATURE_TYPE } from '../i18n/geoCopy';
import { translations } from '../i18n/translations';
import type { SupportedLocale } from '../i18n/locales';
import { useQuizExitConfirmation } from '../hooks/useQuizExitConfirmation';
import { auth } from '../services/firebase';
import { getRoundHints, resetRoundHints } from '../services/quizHints';
import { calculateQuizXp, createQuizResultId, recordCompletedQuiz } from '../services/quizResults';
import { getGeoData, loadGeoData, refreshGeoData } from '../services/geoData';
import { getSeen, markSeen, resetSeen, type SeenMode } from '../services/seenItems';
import { flagOf, nameOfRef, pickName, type GeoDataset, type GeoItem } from '../utils/geoFormat';
import {
  CHRONO_CARDS, CHRONO_GAME_LENGTH, checkChronoGuess, chronoCountsAsCorrect, chronoMaxAttempts, chronoPoints, createChronoGame,
  pickChronoLock, pickChronoReveal, type ChronoEntry, type ChronoKind, type ChronoLevel, type ChronoMode, type ChronoRound, type ChronoSources,
} from '../utils/chronology';

type Props = { mode: ChronoMode; locale: SupportedLocale; onBack: () => void };

const LEVEL_COLORS: Record<ChronoLevel, string> = { veryEasy: '#58D82A', easy: '#9BE23A', medium: '#FFC93C', hard: '#FF6A5F' };
const SEEN_MODE: Record<ChronoMode, SeenMode> = { northsouth: 'chronoNorthSouth', measures: 'chronoMeasures' };
/** Laghi che cambiano molto di superficie (o mari chiusi): la loro misura dipende dall'anno e dalla fonte, meglio non usarli. */
const VARIABLE_LAKES = ['aral', 'chad', 'caspian', 'dead sea', 'great salt', 'urmia', 'poop', 'salton', 'eyre'];

/** Le carte possibili di una modalita', dai dati geografici: citta' con la latitudine; montagne, vulcani, fiumi e laghi con la loro misura. */
function buildSources(mode: ChronoMode, data: GeoDataset): ChronoSources | null {
  if (mode === 'northsouth') {
    const city: ChronoEntry[] = [];
    for (const item of data.items.city) if (item.pos && Number.isFinite(item.pos[0])) city.push({ id: item.id, value: -item.pos[0], fame: item.l });
    return city.length >= CHRONO_CARDS ? { city } : null;
  }
  const height: ChronoEntry[] = [];
  const length: ChronoEntry[] = [];
  const area: ChronoEntry[] = [];
  // Alcuni elementi stanno in piu' categorie (un vulcano che e' anche un'isola, il lago Biwa tra i fiumi...): sulle carte si leggerebbe il tipo
  // sbagliato. Si usano solo quelli di un unico tipo "fisico": montagna/vulcano, fiume o lago.
  const kindsById = new Map<string, Set<string>>();
  for (const item of data.items.nature) {
    const group = item.sub === 'mountain' || item.sub === 'volcano' ? 'height' : (item.sub ?? '');
    const set = kindsById.get(item.id) ?? new Set<string>();
    set.add(group);
    kindsById.set(item.id, set);
  }
  const pure = (item: { id: string }, group: string) => (kindsById.get(item.id)?.size ?? 0) === 1 && kindsById.get(item.id)?.has(group) === true;
  const seenHeight = new Set<string>();
  for (const item of data.items.nature) {
    if ((item.sub === 'mountain' || item.sub === 'volcano') && item.alt && item.alt > 0 && pure(item, 'height')) {
      if (!seenHeight.has(item.id)) { seenHeight.add(item.id); height.push({ id: item.id, value: item.alt, fame: item.l }); }
    } else if (item.sub === 'river' && item.len && item.len > 0 && pure(item, 'river')) length.push({ id: item.id, value: item.len, fame: item.l });
    else if (item.sub === 'lake' && item.sup && item.sup > 0 && pure(item, 'lake') && !VARIABLE_LAKES.some((name) => (item.n[0] ?? '').toLowerCase().includes(name))) area.push({ id: item.id, value: item.sup, fame: item.l });
  }
  return height.length + length.length + area.length >= CHRONO_CARDS ? { height, length, area } : null;
}

/** Una partita nuova: si evitano le carte gia' viste; se non bastano piu' si riparte da capo. Poi le carte della partita si segnano come viste. */
function newGame(mode: ChronoMode, sources: ChronoSources): ChronoRound[] {
  const seenMode = SEEN_MODE[mode];
  let rounds = createChronoGame(sources, getSeen(seenMode));
  if (rounds.length < CHRONO_GAME_LENGTH) {
    resetSeen(seenMode);
    rounds = createChronoGame(sources);
  }
  markSeen(seenMode, rounds.flatMap((round) => round.solution));
  return rounds;
}

/** Prepara i dati (gli stessi degli altri quiz); se non sono ancora pronti li cerca, altrimenti avvisa. */
export default function ChronoQuizScreen({ mode, locale, onBack }: Props) {
  const s = useS();
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<GeoDataset | null>(() => getGeoData());
  const [tried, setTried] = useState(false);
  const sources = useMemo(() => (data ? buildSources(mode, data) : null), [mode, data]);

  useEffect(() => {
    if (data) return;
    let alive = true;
    // Prima si gioca con i dati gia' sul telefono; l'eventuale aggiornamento si scarica in sottofondo.
    void loadGeoData()
      .then((local) => {
        if (alive && local) setData(local);
        return refreshGeoData();
      })
      .catch(() => undefined)
      .finally(() => {
        if (!alive) return;
        setData((current) => current ?? getGeoData());
        setTried(true);
      });
    return () => { alive = false; };
  }, []);

  if (data && sources) return <ChronoGame mode={mode} locale={locale} onBack={onBack} sources={sources} data={data} />;
  const copy = kkCopy[locale];
  return (
    <View style={{ flex: 1, backgroundColor: kk.bgBottom }}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[kk.bgTop, kk.bgMid, kk.bgLow, kk.bgBottom]} locations={[0, 0.3, 0.55, 1]} style={StyleSheet.absoluteFill} />
      <View style={{ paddingTop: insets.top + s(8), paddingHorizontal: s(10) }}>
        <ScreenHeaderBack onPress={onBack} label={copy.back} />
      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: s(30) }}>
        {!tried && <ActivityIndicator size="large" color={kk.white} style={{ marginBottom: s(18) }} />}
        <KText style={{ textAlign: 'center', fontFamily: fonts.bold, fontSize: s(18), lineHeight: s(24), color: kk.white }}>{tried ? CHRONO_TEXT.unavailable[locale] : CHRONO_TEXT.loading[locale]}</KText>
      </View>
    </View>
  );
}

const emptySlots = (): string[] => Array<string>(CHRONO_CARDS).fill('');

type CardInfo = { name: string; subtitle: string };

/** Nome e seconda riga di una carta, per riconoscerla: il Paese (e per i luoghi naturali il tipo). */
function cardInfo(id: string, kind: ChronoKind, data: GeoDataset, locale: SupportedLocale): CardInfo {
  const item: GeoItem | undefined = data.byId[kind === 'city' ? 'city' : 'nature'].get(id);
  if (!item) return { name: '', subtitle: '' };
  const country = `${flagOf(data.names, item.p)} ${nameOfRef(data.names, item.p, locale)}`.trim();
  const type = item.sub ? GEO_NATURE_TYPE[item.sub]?.[locale] : '';
  return { name: pickName(item.n, locale), subtitle: [type, country].filter(Boolean).join(' · ') };
}

const fmtNumber = (value: number, locale: SupportedLocale, digits = 0): string => {
  try { return value.toLocaleString(locale, { maximumFractionDigits: digits }); } catch { return String(Math.round(value)); }
};

/** La misura di una carta come testo: latitudine, altezza (m), lunghezza (km) o superficie (km²). */
function valueText(kind: ChronoKind, value: number, locale: SupportedLocale): string {
  if (kind === 'city') { const lat = -value; return `${fmtNumber(Math.abs(lat), locale, 1)}° ${lat >= 0 ? 'N' : 'S'}`; }
  if (kind === 'height') return `${fmtNumber(value, locale)} m`;
  if (kind === 'length') return `${fmtNumber(value, locale)} km`;
  return `${fmtNumber(value, locale, value < 100 ? 1 : 0)} km²`;
}

function ChronoGame({ mode, locale, onBack, sources, data }: Props & { sources: ChronoSources; data: GeoDataset }) {
  const s = useS();
  const t = translations[locale];
  const copy = kkCopy[locale];
  const text = (v: Record<SupportedLocale, string>) => v[locale];

  const [rounds, setRounds] = useState<ChronoRound[]>(() => newGame(mode, sources));
  const [roundIndex, setRoundIndex] = useState(0);
  const [placed, setPlaced] = useState<string[]>(emptySlots);       // codice della carta in ogni posizione ('' = vuota)
  const [locked, setLocked] = useState<boolean[]>(() => Array<boolean>(CHRONO_CARDS).fill(false));
  const [attempts, setAttempts] = useState(0);
  const [lastCorrect, setLastCorrect] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<string[]>([]);           // carte di cui si vede il valore (aiuto 50/50)
  const [status, setStatus] = useState<'playing' | 'solved' | 'failed'>('playing');
  const [solvedCount, setSolvedCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [earned, setEarned] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [countdownKey, setCountdownKey] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);
  const [saveReason, setSaveReason] = useState('');
  const resultIdRef = useRef<string | null>(null);
  const handleBack = useQuizExitConfirmation(locale, showResult, onBack);

  useEffect(() => { resetRoundHints(); }, []);

  // Fine partita: il risultato si salva come negli altri quiz (XP, punti, statistiche, badge).
  useEffect(() => {
    if (!showResult || rounds.length !== CHRONO_GAME_LENGTH) return;
    setSaveFailed(false);
    const user = auth.currentUser;
    if (!user) {
      console.warn('Chrono result was not saved because no authenticated user is available.');
      setSaveFailed(true);
      setSaveReason('no-user');
      return;
    }
    const resultId = resultIdRef.current ?? createQuizResultId(user.uid);
    resultIdRef.current = resultId;
    void recordCompletedQuiz(user.uid, resultId, {
      mode: `chrono-${mode}`,
      points: totalPoints,
      correctAnswers: solvedCount,
      totalQuestions: CHRONO_GAME_LENGTH,
      hintsUsed: getRoundHints(),
    }).catch((error) => {
      console.warn('Unable to save completed chrono result:', error);
      setSaveFailed(true);
      setSaveReason(String((error as { code?: string; message?: string })?.code ?? (error as Error)?.message ?? error));
    });
  }, [showResult]);

  const total = rounds.length;
  const round = rounds[Math.min(roundIndex, total - 1)];
  // L'ordine in cui l'aiuto 50/50 scopre i valori: due carte a caso per ogni round.
  const revealOrder = useMemo(() => (round ? pickChronoReveal(round, CHRONO_CARDS) : []), [round]);
  const done = status !== 'playing';
  const maxAttempts = round ? chronoMaxAttempts(round.level) : 3;
  const allPlaced = placed.every(Boolean);

  const resetRoundState = () => {
    setPlaced(emptySlots());
    setLocked(Array<boolean>(CHRONO_CARDS).fill(false));
    setAttempts(0);
    setLastCorrect(null);
    setRevealed([]);
    setStatus('playing');
    setEarned(0);
  };

  const tapCard = (id: string) => {
    if (done) return;
    const at = placed.indexOf(id);
    if (at >= 0) {
      if (locked[at]) return;
      setPlaced((p) => p.map((x, i) => (i === at ? '' : x)));
      return;
    }
    const free = placed.indexOf('');
    if (free >= 0) setPlaced((p) => p.map((x, i) => (i === free ? id : x)));
  };

  const confirm = () => {
    if (done || !allPlaced) return;
    const check = checkChronoGuess(round.solution, placed);
    const attempt = attempts + 1;
    setAttempts(attempt);
    setLastCorrect(check.correct.filter(Boolean).length);
    if (check.solved) {
      const points = chronoPoints(attempt);
      setEarned(points);
      setTotalPoints((v) => v + points);
      if (chronoCountsAsCorrect(attempt)) setSolvedCount((v) => v + 1);
      setLocked(Array<boolean>(CHRONO_CARDS).fill(true));
      setStatus('solved');
    } else if (attempt >= chronoMaxAttempts(round.level)) {
      setPlaced(round.solution);
      setLocked(Array<boolean>(CHRONO_CARDS).fill(true));
      setStatus('failed');
    } else {
      // Le carte giuste restano bloccate, le altre tornano da sistemare.
      setLocked(check.correct);
      setPlaced((p) => p.map((x, i) => (check.correct[i] ? x : '')));
    }
  };

  /** Aiuto "Risposta": mette e blocca una carta al suo posto giusto. */
  const lockOne = () => {
    const pick = pickChronoLock(round, placed);
    if (!pick) return;
    setPlaced((p) => p.map((x, i) => (i === pick.position ? pick.id : x === pick.id ? '' : x)));
    setLocked((l) => l.map((x, i) => x || i === pick.position));
  };

  const next = () => {
    if (roundIndex === total - 1) { setShowResult(true); return; }
    setRoundIndex((v) => v + 1);
    resetRoundState();
  };

  const restart = () => {
    setCountdownKey((v) => v + 1);
    setRounds(newGame(mode, sources));
    setRoundIndex(0);
    resetRoundState();
    resultIdRef.current = null;
    resetRoundHints();
    setSolvedCount(0);
    setTotalPoints(0);
    setShowResult(false);
  };

  const cards = round?.cards ?? [];
  const valueShown = (id: string) => done || revealed.includes(id);
  const footer = !showResult && done ? (
    <FeedbackCard correct={status === 'solved'} title={status === 'solved' ? text(CHRONO_TEXT.solved) : text(CHRONO_TEXT.failed)} detail={status === 'solved' ? `+${earned} ${t.pointsLabel}` : text(CHRONO_TEXT.failedDetail)} buttonLabel={roundIndex === total - 1 ? t.seeResults : t.continue} onContinue={next} />
  ) : null;
  const small = { fontFamily: fonts.heavy, fontSize: s(12.5), letterSpacing: 1, color: kk.soft } as const;

  return (
    <>
      <QuizFrame kind={`chrono-${mode}`} onBack={handleBack} points={totalPoints} index={roundIndex} total={total || CHRONO_GAME_LENGTH} question={round ? CHRONO_KIND[round.kind].question[locale] : ''} hideBody={showResult} footer={footer}>
        {!showResult && round ? (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: s(18), marginTop: s(12) }}>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(15), letterSpacing: 0.8, color: kk.soft }}>{text(CHRONO_TEXT.attempt).toUpperCase()} {Math.min(attempts + (done ? 0 : 1), maxAttempts)} / {maxAttempts}</KText>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(15), letterSpacing: 0.8, color: LEVEL_COLORS[round.level] }}>{text(CHRONO_LEVEL[round.level])}</KText>
            </View>
            <KText style={{ marginHorizontal: s(18), marginTop: s(4), fontFamily: fonts.semi, fontSize: s(14.5), color: kk.soft }}>
              {status === 'playing' && lastCorrect !== null ? `${lastCorrect} / ${CHRONO_CARDS} ${text(CHRONO_TEXT.inPlace)} · ` : ''}{round ? CHRONO_KIND[round.kind].hint[locale] : ''}
            </KText>
            <KText style={{ ...small, marginHorizontal: s(18), marginTop: s(8) }}>↑ {CHRONO_KIND[round.kind].first[locale]}</KText>
            <View style={{ marginTop: s(4) }}>
              {cards.map((card) => {
                const info = cardInfo(card.id, round.kind, data, locale);
                const slot = placed.indexOf(card.id);
                const isLocked = slot >= 0 && locked[slot];
                const green = isLocked && status !== 'failed';
                const border = green ? '#58D82A' : status === 'failed' ? 'rgba(255,93,82,0.85)' : slot >= 0 ? kk.yellow : 'rgba(96,150,215,0.45)';
                return (
                  <Pressable key={card.id} onPress={() => tapCard(card.id)} accessibilityRole="button" style={{ marginHorizontal: s(15), marginTop: s(8) }}>
                    <KCard style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: s(11), paddingHorizontal: s(12), borderWidth: 2, borderColor: border }}>
                      <View style={{ width: s(38), height: s(38), borderRadius: s(19), alignItems: 'center', justifyContent: 'center', backgroundColor: green ? '#2E9E2E' : slot >= 0 ? kk.yellow : 'rgba(96,150,215,0.18)' }}>
                        <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(24), color: green ? kk.white : slot >= 0 ? kk.navyText : kk.soft }}>{slot >= 0 ? String(slot + 1) : ''}</KText>
                      </View>
                      <View style={{ flex: 1, marginLeft: s(12) }}>
                        <KText numberOfLines={2} style={{ fontFamily: fonts.bold, fontSize: s(18), lineHeight: s(22), color: kk.white }}>{info.name}</KText>
                        {info.subtitle ? <KText numberOfLines={1} style={{ fontFamily: fonts.semi, fontSize: s(14), color: kk.soft }}>{info.subtitle}</KText> : null}
                      </View>
                      {valueShown(card.id) ? (
                        <View style={{ marginLeft: s(8), paddingHorizontal: s(10), paddingVertical: s(5), borderRadius: s(14), backgroundColor: 'rgba(255,210,31,0.16)', borderWidth: 1, borderColor: 'rgba(255,210,31,0.7)' }}>
                          <KText style={{ fontFamily: fonts.heavy, fontSize: s(16), color: kk.yellow }}>{valueText(round.kind, card.value, locale)}</KText>
                        </View>
                      ) : null}
                    </KCard>
                  </Pressable>
                );
              })}
            </View>
            <KText style={{ ...small, marginHorizontal: s(18), marginTop: s(10), textAlign: 'right' }}>{CHRONO_KIND[round.kind].last[locale]} ↓</KText>
            <QuizHelpControls key={roundIndex} locale={locale} optionIds={revealOrder} correctAnswerId="" disabled={done} onFiftyFifty={(ids) => setRevealed(ids)} onRevealAnswer={lockOne} />
            {!done ? (
              <View style={{ marginHorizontal: s(15), marginTop: s(14), opacity: allPlaced ? 1 : 0.4 }} pointerEvents={allPlaced ? 'auto' : 'none'}>
                <YellowButton label={text(CHRONO_TEXT.confirm)} onPress={confirm} />
              </View>
            ) : null}
          </>
        ) : (
          <QuizResult locale={locale} overlay={null} bonus={null} saveFailedText={saveFailed ? `${copy.saveFailed} (${saveReason})` : null} title={t.resultTitle} scoreLabel={t.resultScore} correct={solvedCount} total={total} points={totalPoints} pointsLabel={t.pointsLabel} xp={calculateQuizXp(solvedCount)} correctLabel={t.correctAnswers} playAgainLabel={t.playAgain} homeLabel={t.backHome} onPlayAgain={restart} onHome={handleBack} />
        )}
      </QuizFrame>
      <QuizCountdown key={countdownKey} locale={locale} onComplete={() => undefined} />
    </>
  );
}
