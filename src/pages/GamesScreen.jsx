import React, { useMemo, useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GAMES_CATALOG } from '../data/gamesData';
import ChampionshipHero from '../components/games/ChampionshipHero';
import CategoryFilters from '../components/games/CategoryFilters';
import GamesGrid from '../components/games/GamesGrid';
import MiniLeaderboard from '../components/games/MiniLeaderboard';

export default function GamesScreen() {
  const { t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredGames = useMemo(() => {
    if (selectedCategory === 'all') return GAMES_CATALOG;
    return GAMES_CATALOG.filter((game) => game.tags.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full lg:px-6 xl:px-8 lg:py-6">
      {/* Mobile Page Sub-Header */}
      <div className="lg:hidden px-4 pt-4 pb-1 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
          <Gamepad2 className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-navy leading-tight">
            {t.gamesPage.title}
          </h1>
          <p className="text-[11px] text-slate-500 font-medium leading-tight">
            {t.gamesPage.subtitle}
          </p>
        </div>
      </div>

      {/* Top Hero: Weekly Championship */}
      <ChampionshipHero />

      {/* Category Filter Pills */}
      <CategoryFilters selected={selectedCategory} onSelect={setSelectedCategory} />

      {/* Responsive Games Grid */}
      <GamesGrid games={filteredGames} />

      {/* Mini Leaderboard Preview */}
      <MiniLeaderboard />
    </div>
  );
}
