import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnswerGrid, ClueHeader, CluePanel, FeedbackCard, GhostButton, QuizFrame, QuizResult, SectionLabel } from '../components/kk/quiz';
import { KText, ScreenHeaderBack } from '../components/kk/parts';
import { kk, fonts, useS } from '../theme/kk';
import { kkCopy } from '../i18n/kkCopy';
import { GEO_LOADING, GEO_QUESTION, GEO_UNAVAILABLE } from '../i18n/geoCopy';
import { difficultyBadge } from '../utils/fameMix';
import QuizCountdown from '../components/QuizCountdown';
import QuizHelpControls from '../components/QuizHelpControls';
import type { SupportedLocale } from '../i18n/locales';
import { translations } from '../i18n/translations';
import { useQuizExitConfirmation } from '../hooks/useQuizExitConfirmation';
import { auth } from '../services/firebase';
import { useChallengeRound } from '../hooks/useChallengeRound';
import { withSeed } from '../utils/rng';
import type { DuelRun } from '../services/duels';
import type { DailyTemplate } from '../data/challengeCatalog';
import { decodeRound, encodeRound } from '../utils/duelRound';
import { getRoundHints } from '../services/quizHints';
import { calculateQuizXp, createQuizResultId, recordCompletedQuiz } from '../services/quizResults';
import { findGeoItem, getGeoData, loadGeoData, refreshGeoData } from '../services/geoData';
import { clueMultipliers, createGeoRound, getGeoClues, pickName, GEO_ROUND_LENGTH, type GeoDataset, type GeoKind, type GeoQuestion } from '../utils/geoFormat';
import { markSeen } from '../services/seenItems';

const REVEAL_INTERVAL_MS = 4000;

type Props = { kind: GeoKind; locale: SupportedLocale; onBack: () => void; daily?: DailyTemplate | null; duel?: DuelRun | null };

/** Prepara i dati; se non sono ancora scaricati li cerca, altrimenti avvisa. */
export default function GeoQuizScreen({ kind, locale, onBack, daily = null, duel = null }: Props) {
  const s = useS();
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<GeoDataset | null>(() => getGeoData());
  const [tried, setTried] = useState(false);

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

  if (data) return <GeoRound kind={kind} locale={locale} onBack={onBack} data={data} daily={daily} duel={duel} />;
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
        <KText style={{ textAlign: 'center', fontFamily: fonts.bold, fontSize: s(18), lineHeight: s(24), color: kk.white }}>{tried ? GEO_UNAVAILABLE[locale] : GEO_LOADING[locale]}</KText>
      </View>
    </View>
  );
}

function GeoRound({ kind, locale, onBack, data, daily = null, duel = null }: Props & { data: GeoDataset }) {
  const challenge = useChallengeRound(daily, locale, duel);
  const t = translations[locale];
  const copy = kkCopy[locale];
  const find = (id: string) => findGeoItem(kind, id);

  // Duello: chi lo crea salva le domande esatte (voci e risposte), chi risponde le ricostruisce.
  const [questions, setQuestions] = useState<GeoQuestion[]>(() => {
    if (duel?.role === 'respond' && duel.round) {
      const fromRound = decodeRound(duel.round, find);
      if (fromRound) {
        markSeen(kind, fromRound.map((q) => q.player.id));
        return fromRound.map((q) => ({ item: q.player, options: q.options }));
      }
    }
    const round = duel ? withSeed(duel.seed, () => createGeoRound(kind, data)) : createGeoRound(kind, data);
    if (duel?.role === 'create') duel.round = encodeRound(round.map((q) => ({ player: q.item, options: q.options })));
    return round;
  });
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hiddenOptionIds, setHiddenOptionIds] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [saveReason, setSaveReason] = useState('');
  const handleBack = useQuizExitConfirmation(locale, showResult, () => { challenge.forfeitDuel(); onBack(); });
  const resultIdRef = useRef<string | null>(null);
  const [revealStage, setRevealStage] = useState(0);
  const [countdownKey, setCountdownKey] = useState(0);
  const [countdownActive, setCountdownActive] = useState(true);
  const total = questions.length;

  useEffect(() => {
    if (!showResult) return;
    setSaveFailed(false);
    const user = auth.currentUser;
    if (!user) {
      console.warn('Quiz result was not saved because no authenticated user is available.');
      setSaveFailed(true);
      setSaveReason('no-user');
      return;
    }
    const resultId = resultIdRef.current ?? createQuizResultId(user.uid);
    resultIdRef.current = resultId;
    void recordCompletedQuiz(user.uid, resultId, {
      mode: kind,
      points: totalPoints,
      correctAnswers: correctCount,
      totalQuestions: GEO_ROUND_LENGTH,
      hintsUsed: getRoundHints(),
    }).then(() => challenge.settle(user.uid, { correctAnswers: correctCount, points: totalPoints }))
    .catch((error) => {
      console.warn('Unable to save completed quiz result:', error);
      setSaveFailed(true);
      setSaveReason(String((error as { code?: string; message?: string })?.code ?? (error as Error)?.message ?? error));
    });
  }, [showResult, totalPoints, correctCount]);

  const question = questions[questionIndex];
  const clues = getGeoClues(question.item, data, locale);
  const isCorrect = selectedAnswer === question.item.id;
  const multipliers = clueMultipliers(clues.length);
  const potentialPoints = Math.round(question.item.points * multipliers[Math.min(revealStage, clues.length - 1)]);

  useEffect(() => {
    if (countdownActive || selectedAnswer !== null || showResult || revealStage >= clues.length - 1) return;
    const timeout = setTimeout(() => setRevealStage((stage) => Math.min(stage + 1, clues.length - 1)), REVEAL_INTERVAL_MS);
    return () => clearTimeout(timeout);
  }, [questionIndex, selectedAnswer, showResult, revealStage, clues.length, countdownActive]);

  const restart = () => {
    setCountdownActive(true);
    setCountdownKey((value) => value + 1);
    setQuestions(createGeoRound(kind, data));
    resultIdRef.current = null;
    challenge.reset();
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setHiddenOptionIds([]);
    setCorrectCount(0);
    setTotalPoints(0);
    setShowResult(false);
    setRevealStage(0);
  };

  const continueRound = () => {
    if (selectedAnswer === null) return;
    if (isCorrect) {
      setCorrectCount((value) => value + 1);
      setTotalPoints((value) => value + potentialPoints);
    }
    if (questionIndex === total - 1) {
      setShowResult(true);
      return;
    }
    setQuestionIndex((value) => value + 1);
    setSelectedAnswer(null);
    setHiddenOptionIds([]);
    setRevealStage(0);
  };

  return (
    <>
      <QuizFrame kind={kind} onBack={handleBack} points={totalPoints} index={questionIndex} total={total} question={GEO_QUESTION[kind][locale]} hideBody={showResult} footer={!showResult && selectedAnswer !== null ? (
        <FeedbackCard correct={isCorrect} title={isCorrect ? t.correct : t.incorrect} detail={isCorrect ? `+${potentialPoints} ${t.pointsLabel}` : `${t.correctWas} ${pickName(question.item.n, locale)}`} buttonLabel={questionIndex === total - 1 ? t.seeResults : t.continue} onContinue={continueRound} />
      ) : null}>
        {!showResult ? (
          <>
            <ClueHeader left={`${t.clueCounter} ${revealStage + 1} / ${clues.length}`} points={potentialPoints} pointsLabel={t.pointsLabel} difficulty={difficultyBadge(question.item.tier, copy)} />
            <CluePanel clues={clues.map((clue, index) => ({ key: clue.label, icon: clue.icon, label: clue.label, value: clue.value, revealed: index <= revealStage }))} />
            {selectedAnswer === null && revealStage < clues.length - 1 ? <GhostButton label={t.revealNextClue} onPress={() => setRevealStage((stage) => Math.min(stage + 1, clues.length - 1))} /> : null}
            <SectionLabel text={t.selectAnswer} />
            <QuizHelpControls key={questionIndex} locale={locale} optionIds={question.options.map((o) => o.id)} correctAnswerId={question.item.id} disabled={selectedAnswer !== null} onFiftyFifty={setHiddenOptionIds} onRevealAnswer={setSelectedAnswer} />
            <View style={{ height: 10 }} />
            <AnswerGrid answers={question.options.filter((o) => !hiddenOptionIds.includes(o.id)).map((o) => ({ id: o.id, label: pickName(o.n, locale) }))} selectedId={selectedAnswer} correctId={question.item.id} onSelect={setSelectedAnswer} />
          </>
        ) : (
          <QuizResult locale={locale} overlay={challenge.overlay} bonus={challenge.banner} saveFailedText={saveFailed ? `${copy.saveFailed} (${saveReason})` : null} title={t.resultTitle} scoreLabel={t.resultScore} correct={correctCount} total={GEO_ROUND_LENGTH} points={totalPoints} pointsLabel={t.pointsLabel} xp={calculateQuizXp(correctCount)} correctLabel={t.correctAnswers} playAgainLabel={t.playAgain} homeLabel={t.backHome} onPlayAgain={restart} onHome={handleBack} />
        )}
      </QuizFrame>
      <QuizCountdown key={countdownKey} locale={locale} onComplete={() => setCountdownActive(false)} />
    </>
  );
}
