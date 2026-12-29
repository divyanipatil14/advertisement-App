import React from 'react';
import { Users, MapPin, Gamepad2, Trophy, Tag, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMMUNITY_GROUPS } from '../../data/communityData';

const ICON_MAP = {
  all: Sparkles,
  indore: MapPin,
  gamers: Gamepad2,
  cricket: Trophy,
  deals: Tag,
  creators: Users,
};

export default function CommunityGroups({ selected, onSelect, layout = 'horizontal' }) {
  const { t } = useApp();
  const pp = t.profilePage;

  if (layout === 'vertical') {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4">
        <h3 className="text-sm font-extrabold text-navy mb-3 flex items-center gap-2">
          <Users className="w-4 h-4 text-brand" />
          {pp.groupsTitle}
        </h3>
        <div className="space-y-1.5">
          {COMMUNITY_GROUPS.map(({ id, key }) => {
            const Icon = ICON_MAP[id] || Users;
            const isActive = selected === id;
            return (
              <button
                key={id}
                onClick={() => onSelect(id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition tap-scale ${
                  isActive
                    ? 'bg-brand text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:bg-brand-soft/50 hover:text-brand'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-gold-light' : 'text-slate-400'}`} />
                <span>{pp.groups[key]}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
      {COMMUNITY_GROUPS.map(({ id, key }) => {
        const Icon = ICON_MAP[id] || Users;
        const isActive = selected === id;
        return (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition tap-scale ${
              isActive
                ? 'bg-navy text-white border-navy shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-light' : 'text-slate-400'}`} />
            <span>{pp.groups[key]}</span>
          </button>
        );
      })}
    </div>
  );
}
