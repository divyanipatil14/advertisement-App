import React from 'react';
import {
  Sparkles,
  Laugh,
  GraduationCap,
  Trophy,
  Gamepad2,
  Music,
  MapPin,
  BadgeCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { REEL_CATEGORIES } from '../../data/reelsData';

const ICON_MAP = {
  all: Sparkles,
  comedy: Laugh,
  education: GraduationCap,
  sports: Trophy,
  gaming: Gamepad2,
  talent: Music,
  local: MapPin,
  sponsored: BadgeCheck,
};

export default function ReelCategoryBar({ selected, onSelect }) {
  const { t } = useApp();
  const labels = t.reelsPage.categories;

  return (
    <div className="w-full px-3 lg:px-0 py-2.5 lg:py-0 lg:mb-4 bg-white/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b border-slate-200/70 lg:border-none sticky top-[104px] lg:static z-20">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {REEL_CATEGORIES.map(({ id, key }) => {
          const Icon = ICON_MAP[id] || Sparkles;
          const isActive = selected === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11.5px] font-bold border transition-all duration-200 tap-scale ${
                isActive
                  ? id === 'sponsored'
                    ? 'bg-gradient-to-r from-brand to-amber-500 text-white border-transparent shadow-md'
                    : 'bg-navy text-white border-navy shadow-md'
                  : 'bg-slate-50 lg:bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  isActive ? 'text-gold-light' : id === 'sponsored' ? 'text-brand' : 'text-slate-400'
                }`}
              />
              <span>{labels[key]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
