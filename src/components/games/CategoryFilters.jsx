import React from 'react';
import { Sparkles, HelpCircle, Puzzle, Zap, BadgeCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GAME_CATEGORIES } from '../../data/gamesData';

const CAT_ICONS = {
  all: Sparkles,
  quiz: HelpCircle,
  puzzle: Puzzle,
  action: Zap,
  sponsored: BadgeCheck,
};

export default function CategoryFilters({ selected, onSelect }) {
  const { t } = useApp();
  const labels = t.gamesPage.categories;

  return (
    <div className="mt-5 lg:mt-6 px-4 lg:px-0">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:flex-wrap">
        {GAME_CATEGORIES.map(({ id, key }) => {
          const Icon = CAT_ICONS[id] || Sparkles;
          const isActive = selected === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-200 tap-scale ${
                isActive
                  ? 'bg-navy text-white border-navy shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-light' : 'text-slate-400'}`} />
              <span>{labels[key]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
