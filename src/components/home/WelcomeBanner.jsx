import React from 'react';
import { Flame, Sparkles, CheckCircle2, Trophy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { USER_PROFILE } from '../../data/mockData';

export default function WelcomeBanner() {
  const { language, t, xp } = useApp();
  const xpGoal = USER_PROFILE.xpGoal;
  const remaining = Math.max(0, xpGoal - xp);
  const progress = Math.min(100, Math.round((xp / xpGoal) * 100));

  return (
    <section className="px-4 lg:px-0 pt-4 lg:pt-0">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-4 sm:p-6 lg:p-7 text-white shadow-lg">
        {/* Decorative background glows */}
        <div className="pointer-events-none absolute -top-10 -right-8 w-36 h-36 rounded-full bg-brand-light/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 w-36 h-36 rounded-full bg-gold/20 blur-2xl" />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-light/95 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.tagline}</span>
            </div>
            <h1 className="text-[21px] font-extrabold tracking-tight leading-tight">
              {t.welcomeBack} {USER_PROFILE.name}! 👋
            </h1>
            <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-emerald-300 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.dailyCheckIn}</span>
            </div>
          </div>

          {/* Daily Streak Badge */}
          <div className="shrink-0 flex flex-col items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-2 min-w-[78px]">
            <div className="flex items-center gap-1 text-gold-light">
              <Flame className="w-4 h-4 fill-gold text-gold animate-pulse-soft" />
              <span className="text-lg font-extrabold leading-none">{USER_PROFILE.streakDays}</span>
            </div>
            <span className="text-[9.5px] font-bold text-slate-200 mt-1 text-center leading-tight">
              {t.streakLabel}
            </span>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="relative z-10 mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-bold text-white flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-gold-light" />
              {t.levelLabel} {USER_PROFILE.level}
            </span>
            <span className="font-semibold text-slate-200">
              {remaining > 0 ? (
                <>
                  <span className="text-gold-light font-bold">{remaining} XP</span> {t.nextReward}
                </>
              ) : (
                <span className="text-emerald-300 font-bold">Silver Unlocked! 🎉</span>
              )}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold via-amber-300 to-emerald-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1 text-[10px] font-medium text-slate-300">
            <span>{xp.toLocaleString('en-IN')} XP</span>
            <span>{xpGoal.toLocaleString('en-IN')} XP</span>
          </div>
        </div>
      </div>
    </section>
  );
}
