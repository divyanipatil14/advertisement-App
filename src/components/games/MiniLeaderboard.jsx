import React from 'react';
import { Crown, MapPin, Coins, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LEADERBOARD_TOP3 } from '../../data/gamesData';
import { USER_PROFILE } from '../../data/mockData';

export default function MiniLeaderboard() {
  const { language, t, xp, selectedCity } = useApp();
  const gp = t.gamesPage;

  return (
    <section className="px-4 lg:px-0 mt-7 mb-4">
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-navy via-slate-900 to-indigo-950 text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold-light">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[15px] font-extrabold leading-tight">{gp.leaderboardTitle}</h3>
              <p className="text-[11px] text-slate-300 font-medium mt-0.5">{gp.leaderboardSub}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-emerald-300 text-[10.5px] font-bold">
            <TrendingUp className="w-3 h-3" />
            Live
          </span>
        </div>

        {/* Top 3 Players List */}
        <div className="divide-y divide-slate-100">
          {LEADERBOARD_TOP3.map((player) => (
            <div
              key={player.rank}
              className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 text-center text-lg leading-none shrink-0" aria-label={`Rank ${player.rank}`}>
                  {player.badge}
                </span>

                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${player.avatarBg} text-white font-extrabold text-xs flex items-center justify-center shadow-sm shrink-0`}
                >
                  {player.initials}
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-navy truncate">
                    {language === 'hi' ? player.nameHi : player.name}
                  </p>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-500 mt-0.5">
                    <MapPin className="w-3 h-3 text-brand" />
                    {language === 'hi' ? player.cityHi : player.city}
                  </span>
                </div>
              </div>

              <div className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-soft text-gold-dark text-xs font-extrabold">
                <Coins className="w-3.5 h-3.5 text-gold-dark" />
                {player.xp.toLocaleString('en-IN')} XP
              </div>
            </div>
          ))}
        </div>

        {/* Current User Rank Row */}
        <div className="px-4 sm:px-5 py-3 bg-brand-soft/45 border-t border-brand/15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-7 text-center text-xs font-extrabold text-brand shrink-0">#28</span>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand to-indigo-700 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
              AP
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-extrabold text-navy truncate">
                {USER_PROFILE.name} ({gp.yourRank})
              </p>
              <span className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-brand">
                <MapPin className="w-3 h-3" />
                {language === 'hi' ? selectedCity.shortHi : selectedCity.short}
              </span>
            </div>
          </div>

          <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy text-gold-light text-xs font-extrabold">
            <Coins className="w-3.5 h-3.5 text-gold" />
            {xp.toLocaleString('en-IN')} XP
          </span>
        </div>
      </div>
    </section>
  );
}
