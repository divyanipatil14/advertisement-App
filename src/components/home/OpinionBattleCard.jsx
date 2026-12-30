import React, { useState } from 'react';
import {
  ShieldCheck,
  Coins,
  CheckCircle2,
  Megaphone,
  Gift,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INITIAL_OPINION_BATTLES } from '../../data/opinionBattleData';

export default function OpinionBattleCard() {
  const {
    language,
    t,
    votedBattles,
    battleVotes,
    castOpinionVote,
    setShowSponsorBattleModal,
  } = useApp();

  const ob = t.opinionBattle;
  const [battleIndex, setBattleIndex] = useState(0);

  const battle = INITIAL_OPINION_BATTLES[battleIndex];
  const userChoice = votedBattles[battle.id];
  const counts = battleVotes[battle.id] || {
    a: battle.optionA.initialVotes,
    b: battle.optionB.initialVotes,
  };
  const totalVotes = counts.a + counts.b;
  const pctA = totalVotes > 0 ? Math.round((counts.a / totalVotes) * 100) : 50;
  const pctB = 100 - pctA;

  const handleNext = () =>
    setBattleIndex((prev) => (prev + 1) % INITIAL_OPINION_BATTLES.length);
  const handlePrev = () =>
    setBattleIndex(
      (prev) => (prev - 1 + INITIAL_OPINION_BATTLES.length) % INITIAL_OPINION_BATTLES.length
    );

  return (
    <section className="px-4 lg:px-0 mt-5">
      <div className="relative overflow-hidden rounded-3xl bg-white border-2 border-brand/20 shadow-card p-4 sm:p-5">
        {/* Soft decorative corners */}
        <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gold/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-brand/10 blur-2xl" />

        {/* Top Badges Row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">
              <ShieldCheck className="w-3 h-3" />
              {ob.freeBadge}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
              {ob.noBettingNote}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-soft text-amber-800 text-[10px] font-extrabold">
              <Coins className="w-3 h-3" />
              +{battle.xpReward} XP
            </span>
          </div>

          {/* Switch Poll Buttons */}
          {INITIAL_OPINION_BATTLES.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-brand-soft hover:text-brand text-navy flex items-center justify-center transition tap-scale"
                aria-label={ob.prevBattle}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10.5px] font-extrabold text-slate-500 tabular-nums px-1">
                {battleIndex + 1}/{INITIAL_OPINION_BATTLES.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-brand-soft hover:text-brand text-navy flex items-center justify-center transition tap-scale"
                aria-label={ob.nextBattle}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Question Header */}
        <div className="relative z-10 mb-3.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-brand uppercase tracking-wide mb-0.5">
            <Flame className="w-3.5 h-3.5 fill-gold text-gold" />
            <span>
              {language === 'hi' ? battle.cityHi : battle.city} • Front-Page Battle
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-navy leading-tight">
            {language === 'hi' ? battle.questionHi : battle.question}
          </h2>
          <p className="text-[11.5px] text-slate-500 font-medium mt-0.5">
            {language === 'hi' ? battle.subtitleHi : battle.subtitle}
          </p>
        </div>

        {/* Option A vs Option B Voting Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-3">
          {[
            {
              key: 'A',
              opt: battle.optionA,
              pct: pctA,
              votes: counts.a,
              barCls: 'bg-gradient-to-r from-brand to-indigo-500',
              activeRing: 'border-brand ring-2 ring-brand/25 bg-brand-soft/30',
              pctText: 'text-brand',
            },
            {
              key: 'B',
              opt: battle.optionB,
              pct: pctB,
              votes: counts.b,
              barCls: 'bg-gradient-to-r from-gold to-orange-500',
              activeRing: 'border-amber-500 ring-2 ring-gold/30 bg-gold-soft/40',
              pctText: 'text-amber-700',
            },
          ].map(({ key, opt, pct, votes, barCls, activeRing, pctText }) => {
            const isSelected = userChoice === key;
            const hasVoted = Boolean(userChoice);
            return (
              <button
                type="button"
                key={key}
                disabled={hasVoted}
                onClick={() => castOpinionVote(battle, key)}
                className={`relative overflow-hidden rounded-2xl border-2 p-3.5 text-left transition-all duration-200 ${
                  hasVoted
                    ? isSelected
                      ? activeRing
                      : 'border-slate-200 bg-slate-50/80'
                    : 'border-slate-200 bg-slate-50 hover:border-brand hover:bg-white hover:shadow-md tap-scale cursor-pointer'
                }`}
              >
                {/* Live Animated Percentage Fill */}
                {hasVoted && (
                  <div
                    className={`absolute inset-y-0 left-0 opacity-15 transition-all duration-700 ease-out ${barCls}`}
                    style={{ width: `${pct}%` }}
                  />
                )}

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-xl shrink-0">
                      {opt.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-navy leading-tight truncate">
                        {language === 'hi' ? opt.labelHi : opt.label}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                        {language === 'hi' ? opt.subHi : opt.sub}
                      </p>
                    </div>
                  </div>

                  {hasVoted ? (
                    <span className={`text-base font-extrabold tabular-nums shrink-0 ${pctText}`}>
                      {pct}%
                    </span>
                  ) : (
                    <span className="shrink-0 px-2 py-0.5 rounded-full bg-navy text-white text-[10px] font-extrabold">
                      Vote
                    </span>
                  )}
                </div>

                {/* Progress Bar Line after voting */}
                {hasVoted && (
                  <div className="relative z-10 mt-3 space-y-1">
                    <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ease-out ${barCls}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10.5px] font-bold">
                      <span className="text-slate-500 tabular-nums">
                        {votes.toLocaleString('en-IN')} {ob.liveVotes}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {ob.votedBadge}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer: Coupon Hint + Total Votes + Sponsor Link */}
        <div className="relative z-10 mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2 text-slate-600 font-semibold min-w-0">
            <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
              <Gift className="w-3.5 h-3.5" />
              {language === 'hi' ? battle.couponHintHi : battle.couponHint}
            </span>
            <span className="text-slate-300">•</span>
            <span className="tabular-nums font-bold text-slate-500">
              {totalVotes.toLocaleString('en-IN')} {ob.liveVotes}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowSponsorBattleModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-soft hover:bg-gold border border-amber-200 text-navy text-[10.5px] font-extrabold transition tap-scale shrink-0"
          >
            <Megaphone className="w-3 h-3 text-amber-700" />
            {ob.sponsorLink}
          </button>
        </div>
      </div>
    </section>
  );
}
