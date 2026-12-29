import React from 'react';
import {
  Brain,
  Trophy,
  SpellCheck2,
  LayoutGrid,
  Hash,
  Binary,
  CarFront,
  Coins,
  Flame,
  Users,
  Play,
  BadgeCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ICON_MAP = {
  Brain,
  Trophy,
  SpellCheck2,
  LayoutGrid,
  Hash,
  Binary,
  CarFront,
};

export default function GamesGrid({ games }) {
  const { language, t, setActiveQuizId, showToast } = useApp();
  const gp = t.gamesPage;

  const handlePlay = (game) => {
    if (game.playable && game.quizId) {
      setActiveQuizId(game.quizId);
    } else {
      showToast(
        language === 'hi'
          ? `${game.titleHi} जल्द ही अनलॉक हो रहा है! अभी GK या Cricket Quiz खेलें।`
          : `${game.title} unlocks soon! Try GK Quiz or Cricket Quiz now.`,
        'info'
      );
    }
  };

  if (games.length === 0) {
    return (
      <div className="px-4 lg:px-0 py-10 text-center text-sm text-slate-500 font-medium">
        {gp.noGamesFound}
      </div>
    );
  }

  return (
    <div className="px-4 lg:px-0 mt-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {games.map((game) => {
        const Icon = ICON_MAP[game.icon] || Trophy;

        return (
          <div
            key={game.id}
            className={`group rounded-2xl bg-white border ${game.cardTint} shadow-card hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 p-3.5 sm:p-4 flex flex-col justify-between relative overflow-hidden`}
          >
            {/* Top Badges */}
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${game.accentBg} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div className="flex flex-col items-end gap-1">
                  {game.isHot && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9.5px] font-extrabold tracking-wide shadow-sm">
                      <Flame className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
                      {gp.hotBadge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark text-[10px] font-extrabold">
                    <Coins className="w-2.5 h-2.5" />
                    {game.xpLabel}
                  </span>
                </div>
              </div>

              {/* Sponsored Tag */}
              {game.isSponsored && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-soft/70 text-brand text-[9.5px] font-bold mb-1.5">
                  <BadgeCheck className="w-3 h-3" />
                  {game.sponsorName}
                </span>
              )}

              {/* Title & Subtitle */}
              <h3 className="text-[14px] sm:text-[15px] font-extrabold text-navy leading-snug line-clamp-2">
                {language === 'hi' ? game.titleHi : game.title}
              </h3>
              <p className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-1">
                {language === 'hi' ? game.subtitleHi : game.subtitle}
              </p>
            </div>

            {/* Footer: Players + Play Free Button */}
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between text-[10.5px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3 h-3 text-emerald-500" />
                  {game.players} {t.playersOnline}
                </span>
                {game.playable && (
                  <span className="text-[9.5px] font-extrabold text-emerald-600 uppercase">
                    ● Live
                  </span>
                )}
              </div>

              <button
                onClick={() => handlePlay(game)}
                className={`w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-extrabold transition-all tap-scale ${
                  game.playable
                    ? 'bg-gradient-to-r from-brand to-indigo-600 text-white hover:brightness-110 shadow-glow-purple'
                    : 'bg-navy text-white hover:bg-brand'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {gp.playFree}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
