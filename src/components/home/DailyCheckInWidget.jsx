import React from 'react';
import { Flame, Check, Gift, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DAILY_CHECKIN_REWARDS } from '../../data/upgradeData';

export default function DailyCheckInWidget() {
  const { t, checkedInDays, dailyBonusClaimed, streakDays, claimDailyBonus } = useApp();
  const up = t.upgrade;

  return (
    <section className="px-4 lg:px-0 mt-5">
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gold-soft text-amber-700 flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4 fill-gold text-gold" />
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-navy leading-tight">
                {up.checkinTitle}
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold tabular-nums">
                {streakDays} {up.dayStreakLabel}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-500 font-medium mt-1">{up.checkinSub}</p>
          </div>

          <button
            type="button"
            disabled={dailyBonusClaimed}
            onClick={claimDailyBonus}
            className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-extrabold transition tap-scale ${
              dailyBonusClaimed
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                : 'bg-gradient-to-r from-gold to-amber-500 text-navy shadow-glow-gold hover:brightness-105'
            }`}
          >
            {dailyBonusClaimed ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3px]" />
                <span>{up.dailyClaimedBtn}</span>
              </>
            ) : (
              <>
                <Gift className="w-3.5 h-3.5" />
                <span>{up.claimDailyBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* 7-Day Check-In Tracker */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {DAILY_CHECKIN_REWARDS.map((item) => {
            const isClaimed = checkedInDays.includes(item.day);
            const isToday = item.day === 7 && !dailyBonusClaimed;
            return (
              <div
                key={item.day}
                className={`rounded-2xl border p-2 sm:p-2.5 flex flex-col items-center justify-center text-center transition-all ${
                  isClaimed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : isToday
                      ? 'bg-gradient-to-b from-gold-soft to-amber-100 border-gold animate-glow-border text-navy'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                <span className="text-[10px] font-extrabold leading-none">{item.label}</span>
                <div
                  className={`my-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                    isClaimed
                      ? 'bg-emerald-500 text-white'
                      : isToday
                        ? 'bg-navy text-gold-light'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isClaimed ? (
                    <Check className="w-3.5 h-3.5 stroke-[3px]" />
                  ) : item.special ? (
                    <Sparkles className="w-3.5 h-3.5" />
                  ) : (
                    item.day
                  )}
                </div>
                <span className="text-[9px] sm:text-[10px] font-extrabold leading-tight tabular-nums truncate max-w-full">
                  {item.special ? '+₹5' : `+${item.xp}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
