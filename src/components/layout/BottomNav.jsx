import React from 'react';
import { Home, Gamepad2, Clapperboard, ShoppingBag, Wallet, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', icon: Home, labelKey: 'home' },
  { id: 'games', icon: Gamepad2, labelKey: 'games' },
  { id: 'reels', icon: Clapperboard, labelKey: 'reels' },
  { id: 'shopping', icon: ShoppingBag, labelOverride: 'navShop' },
  { id: 'wallet', icon: Wallet, labelKey: 'wallet' },
  { id: 'profile', icon: User, labelKey: 'profile' },
];

export default function BottomNav() {
  const { activeTab, setActiveTab, t } = useApp();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-nav px-1.5 pt-1.5 pb-2.5"
      aria-label="Primary Bottom Navigation"
    >
      <div className="grid grid-cols-6 items-center">
        {NAV_ITEMS.map(({ id, icon: Icon, labelKey, labelOverride }) => {
          const isActive = activeTab === id;
          const label = labelOverride ? t.upgrade[labelOverride] : t.nav[labelKey];
          return (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex flex-col items-center justify-center gap-0.5 py-1 group focus:outline-none tap-scale min-w-0"
              aria-current={isActive ? 'page' : undefined}
            >
              <div
                className={`relative flex items-center justify-center w-10 h-7 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-soft text-brand shadow-sm'
                    : 'text-slate-500 group-hover:text-navy group-hover:bg-slate-100'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] transition-transform duration-200 ${
                    isActive ? 'stroke-[2.4px] scale-105' : 'stroke-[1.9px]'
                  }`}
                />
                {isActive && (
                  <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-brand" />
                )}
              </div>
              <span
                className={`text-[10px] leading-tight transition-colors truncate max-w-full ${
                  isActive ? 'font-bold text-brand' : 'font-medium text-slate-500'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
