import React, { useEffect, useState } from 'react';
import {
  X,
  Clock,
  Coins,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
  Sparkles,
  BadgeCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QUIZ_DATA } from '../../data/gamesData';

const QUESTION_SECONDS = 15;

export default function QuizModal() {
  const { language, t, activeQuizId, setActiveQuizId, addXp } = useApp();
  const qm = t.gamesPage.quizModal;

  const quiz = activeQuizId ? QUIZ_DATA[activeQuizId] : null;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // number | 'timeout' | null
  const [score, setScore] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [finished, setFinished] = useState(false);
  const [claimed, setClaimed] = useState(false);

  // Reset state whenever a new quiz opens
  useEffect(() => {
    if (activeQuizId) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setScore(0);
      setEarnedXp(0);
      setTimeLeft(QUESTION_SECONDS);
      setFinished(false);
      setClaimed(false);
    }
  }, [activeQuizId]);

  // Countdown timer per question
  useEffect(() => {
    if (!quiz || finished || selectedOption !== null) return;

    if (timeLeft <= 0) {
      setSelectedOption('timeout');
      return;
    }

    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [quiz, finished, selectedOption, timeLeft]);

  if (!quiz) return null;

  const total = quiz.questions.length;
  const q = quiz.questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === q.correctIndex;
  const accuracy = Math.round((score / total) * 100);
  const timerPercent = Math.round((timeLeft / QUESTION_SECONDS) * 100);

  const handleSelectOption = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    if (idx === q.correctIndex) {
      setScore((prev) => prev + 1);
      setEarnedXp((prev) => prev + quiz.xpPerCorrect);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTimeLeft(QUESTION_SECONDS);
    } else {
      setFinished(true);
    }
  };

  const handleClaim = () => {
    if (!claimed && earnedXp > 0) {
      addXp(
        earnedXp,
        language === 'hi'
          ? `शानदार! +${earnedXp} XP वॉलेट में जोड़े गए 🎉`
          : `Awesome! +${earnedXp} XP added to your Wallet 🎉`,
        `${quiz.title} Reward`,
        `${quiz.titleHi} रिवॉर्ड`
      );
      setClaimed(true);
    }
    setActiveQuizId(null);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setEarnedXp(0);
    setTimeLeft(QUESTION_SECONDS);
    setFinished(false);
    setClaimed(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy/75 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setActiveQuizId(null)} />

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
        {/* Header Bar */}
        <div className={`bg-gradient-to-r ${quiz.gradient} text-white px-5 py-4`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                  <BadgeCheck className="w-3 h-3" />
                  {quiz.sponsor}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold">
                  <Coins className="w-3 h-3" />
                  {earnedXp} XP
                </span>
              </div>
              <h3 className="text-lg font-extrabold mt-1.5 leading-tight">
                {language === 'hi' ? quiz.titleHi : quiz.title}
              </h3>
            </div>
            <button
              onClick={() => setActiveQuizId(null)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
              aria-label={t.close}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Dots (while playing) */}
          {!finished && (
            <div className="mt-3 flex items-center gap-1.5">
              {quiz.questions.map((item, idx) => (
                <div
                  key={item.id}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    idx < currentIndex
                      ? 'bg-emerald-300'
                      : idx === currentIndex
                        ? 'bg-white'
                        : 'bg-white/25'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* BODY: PLAYING STATE */}
        {!finished ? (
          <div className="p-5">
            {/* Meta Row: Question Count, Score, Timer */}
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-bold text-slate-500">
                {qm.question} {currentIndex + 1} {qm.of} {total}
              </span>
              <span className="text-xs font-extrabold text-brand">
                {qm.score}: {score}/{total}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold tabular-nums ${
                  timeLeft <= 5
                    ? 'bg-rose-100 text-rose-600 animate-pulse'
                    : 'bg-slate-100 text-navy'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {timeLeft}s
              </span>
            </div>

            {/* Timer Bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-4">
              <div
                className={`h-full transition-all duration-700 ease-linear rounded-full ${
                  timeLeft <= 5 ? 'bg-rose-500' : 'bg-gradient-to-r from-brand to-gold'
                }`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>

            {/* Question Text */}
            <h4 className="text-[16px] font-extrabold text-navy leading-snug mb-4 min-h-[48px]">
              {language === 'hi' ? q.questionHi : q.question}
            </h4>

            {/* Multiple-Choice Options */}
            <div className="space-y-2.5">
              {(language === 'hi' ? q.optionsHi : q.options).map((opt, idx) => {
                let stateClass =
                  'bg-slate-50 border-slate-200 text-navy hover:border-brand hover:bg-brand-soft/40';
                let icon = null;

                if (isAnswered) {
                  if (idx === q.correctIndex) {
                    stateClass = 'bg-emerald-50 border-emerald-500 text-emerald-800';
                    icon = <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
                  } else if (idx === selectedOption) {
                    stateClass = 'bg-rose-50 border-rose-500 text-rose-800';
                    icon = <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
                  } else {
                    stateClass = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 text-left text-sm font-bold transition-all duration-150 ${
                      !isAnswered ? 'tap-scale' : 'cursor-default'
                    } ${stateClass}`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-slate-600 flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="truncate">{opt}</span>
                    </span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback + Next Button */}
            {isAnswered && (
              <div className="mt-4 animate-fade-in">
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-xs mb-3 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  <p className="font-extrabold">
                    {selectedOption === 'timeout'
                      ? qm.timeUp
                      : isCorrect
                        ? `${qm.correct} +${quiz.xpPerCorrect} XP`
                        : qm.incorrect}
                  </p>
                  <p className="mt-0.5 font-medium opacity-90">
                    {language === 'hi' ? q.factHi : q.fact}
                  </p>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-navy hover:bg-brand text-white text-sm font-extrabold transition tap-scale shadow-md"
                >
                  <span>{currentIndex + 1 < total ? qm.nextQuestion : qm.seeResults}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* BODY: RESULT SCREEN */
          <div className="p-6 text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-gold-light to-amber-500 text-navy flex items-center justify-center shadow-glow-gold mb-4">
              <Trophy className="w-10 h-10" />
            </div>

            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-soft text-brand text-[11px] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {qm.completedTitle}
            </span>
            <h4 className="text-xl font-extrabold text-navy">
              {score >= 3 ? qm.greatJob : qm.keepPracticing}
            </h4>

            {/* Stats Row */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 py-3 px-2">
                <p className="text-lg font-extrabold text-navy leading-none">
                  {score}/{total}
                </p>
                <p className="text-[10.5px] font-semibold text-slate-500 mt-1">{qm.score}</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 py-3 px-2">
                <p className="text-lg font-extrabold text-emerald-700 leading-none">{accuracy}%</p>
                <p className="text-[10.5px] font-semibold text-emerald-600 mt-1">{qm.accuracy}</p>
              </div>
              <div className="rounded-2xl bg-gold-soft border border-amber-200 py-3 px-2">
                <p className="text-lg font-extrabold text-gold-dark leading-none">+{earnedXp}</p>
                <p className="text-[10.5px] font-semibold text-amber-700 mt-1">{qm.earnedXp}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5">
              <button
                onClick={handleClaim}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
              >
                <Coins className="w-4 h-4 text-gold-light" />
                {earnedXp > 0 ? `${qm.claimXp} (+${earnedXp} XP)` : qm.done}
              </button>

              <button
                onClick={handleRestart}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold transition tap-scale"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {qm.playAgain}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
