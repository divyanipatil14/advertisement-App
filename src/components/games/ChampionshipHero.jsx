import React, { useEffect, useState } from 'react';
import { Trophy, Clock, Users, Sparkles, CheckCircle2, Gift } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ChampionshipHero() {
  const { t, joinedChampionship, joinChampionship } = useApp();
  const gp = t.gamesPage;

  // Live ticking countdown timer (starts at 2d 14h 32m 18s)
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 14 * 3600 + 32 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="px-4 lg:px-0 pt-4 lg:pt-0">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 sm:p-6 lg:p-7 text-white shadow-xl">
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full bg-gold/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-14 -left-10 w-44 h-44 rounded-full bg-brand-light/30 blur-2xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Left: Info */}
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold text-navy text-[10.5px] font-extrabold uppercase tracking-wide shadow-sm">
                <Sparkles className="w-3 h-3" />
                {gp.championshipBadge}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-semibold text-white">
                <Users className="w-3.5 h-3.5 text-emerald-300" />
                {gp.participants}
              </span>
            </div>

            <h2 className="text-[22px] sm:text-2xl lg:text-[28px] font-extrabold tracking-tight leading-tight">
              {gp.championshipTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/90 mt-1.5 leading-relaxed">
              {gp.championshipSub}
            </p>

            {/* Prize Pool Pill */}
            <div className="mt-4 inline-flex items-center gap-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm px-3.5 py-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-light to-amber-600 text-navy flex items-center justify-center shadow-glow-gold shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-light leading-none">
                  {gp.prizePool}
                </p>
                <p className="text-sm font-extrabold text-white mt-1 leading-none">
                  {gp.prizeValue}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Countdown + Join CTA */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3.5 shrink-0">
            <div className="rounded-2xl bg-navy-deep/70 border border-white/15 px-4 py-3 backdrop-blur-sm">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1 mb-1.5">
                <Clock className="w-3 h-3 text-gold-light" />
                {gp.endsIn}
              </p>
              <div className="flex items-center gap-1.5 text-center">
                {[
                  { val: pad(days), label: gp.days },
                  { val: pad(hours), label: gp.hrs },
                  { val: pad(mins), label: gp.mins },
                  { val: pad(secs), label: gp.secs },
                ].map((unit, idx) => (
                  <React.Fragment key={unit.label}>
                    <div className="min-w-[38px] rounded-xl bg-white/10 px-1.5 py-1">
                      <span className="block text-base font-extrabold text-gold-light leading-none tabular-nums">
                        {unit.val}
                      </span>
                      <span className="block text-[9px] font-semibold text-slate-300 mt-0.5 uppercase">
                        {unit.label}
                      </span>
                    </div>
                    {idx < 3 && <span className="text-slate-400 font-extrabold text-xs">:</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <button
              onClick={joinChampionship}
              disabled={joinedChampionship}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold transition-all duration-200 tap-scale shadow-lg ${
                joinedChampionship
                  ? 'bg-emerald-500 text-white cursor-default'
                  : 'bg-gradient-to-r from-gold-light via-gold to-amber-500 text-navy hover:brightness-105 shadow-glow-gold'
              }`}
            >
              {joinedChampionship ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {gp.joined}
                </>
              ) : (
                <>
                  <Trophy className="w-4 h-4" />
                  {gp.joinFree}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
