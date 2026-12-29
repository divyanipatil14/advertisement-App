import React from 'react';
import { Gamepad2, Brain, Trophy, SpellCheck2, LayoutGrid, Users, Coins } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QUICK_PLAY_GAMES } from '../../data/mockData';
import SectionHeader from '../common/SectionHeader';

const ICON_MAP = {
  Brain,
  Trophy,
  SpellCheck2,
  LayoutGrid,
};

export default function QuickPlayGames() {
  const { language, t, setActiveTab, setActiveQuizId } = useApp();

  const handleGameClick = (game) => {
    if (game.id === 'g1') {
      setActiveQuizId('gk');
    } else if (game.id === 'g2') {
      setActiveQuizId('cricket');
    } else {
      setActiveTab('games');
    }
  };

  return (
    <section className="mt-6 lg:mt-8">
      <SectionHeader
        icon={Gamepad2}
        iconClass="bg-gold-soft text-gold-dark"
        title={t.quickPlayGames}
        subtitle={t.quickPlaySub}
        actionLabel={t.seeAll}
        onAction={() => setActiveTab('games')}
      />

      <div className="px-4 lg:px-0 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {QUICK_PLAY_GAMES.map((game) => {
          const Icon = ICON_MAP[game.icon] || Gamepad2;
          return (
            <button
              key={game.id}
              onClick={() => handleGameClick(game)}
              className={`group text-left rounded-2xl p-3.5 lg:p-4 bg-white border ${game.borderColor} shadow-card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 tap-scale flex flex-col justify-between`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div
                  className={`w-11 h-11 rounded-2xl ${game.iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark text-[10px] font-extrabold">
                  <Coins className="w-2.5 h-2.5" />
                  {game.reward}
                </span>
              </div>

              <div>
                <h3 className="text-[14px] font-extrabold text-navy leading-snug">
                  {language === 'hi' ? game.titleHi : game.title}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5 line-clamp-1">
                  {language === 'hi' ? game.subtitleHi : game.subtitle}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                  <Users className="w-3 h-3 text-emerald-500" />
                  {game.players} {t.playersOnline}
                </span>
                <span className="text-[11px] font-extrabold text-brand group-hover:translate-x-0.5 transition-transform">
                  {t.play} →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
