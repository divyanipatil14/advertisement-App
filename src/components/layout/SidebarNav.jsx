import React, { useState } from 'react';
import {
  Home,
  Gamepad2,
  Clapperboard,
  Wallet,
  User,
  Coins,
  IndianRupee,
  Flame,
  ChevronRight,
  ChevronLeft,
  Briefcase,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', icon: Home, labelKey: 'home' },
  { id: 'games', icon: Gamepad2, labelKey: 'games' },
  { id: 'reels', icon: Clapperboard, labelKey: 'reels' },
  { id: 'shopping', icon: ShoppingBag, labelOverride: 'navShop' },
  { id: 'creator', icon: Sparkles, labelOverride: 'navCreator' },
  { id: 'wallet', icon: Wallet, labelKey: 'wallet' },
  { id: 'profile', icon: User, labelKey: 'profile' },
];

export default function SidebarNav() {
  const { activeTab, setActiveTab, t, language, xp, cash, streakDays, userProfile } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const initials = userProfile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside
      className={`hidden lg:flex lg:flex-col shrink-0 self-start bg-navy text-white sticky top-0 h-screen border-r border-slate-800/80 z-30 transition-all duration-250 ${
        collapsed ? 'w-[78px]' : 'w-64'
      }`}
      aria-label="Desktop Sidebar Navigation"
    >
      {/* Brand Header + Collapse Toggle */}
      <div className="px-4 pt-5 pb-4 border-b border-white/10 flex items-center justify-between gap-2">
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 text-left tap-scale focus:outline-none min-w-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-light via-brand to-indigo-700 flex items-center justify-center shadow-glow-purple relative shrink-0">
            <span className="font-extrabold text-white text-xl leading-none">A</span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold ring-2 ring-navy" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <span className="text-xl font-extrabold tracking-tight text-white block leading-none">
                Ad<span className="text-gold-light">Mitra</span>
              </span>
              <p className="text-[10.5px] text-slate-300 font-medium mt-1 truncate">
                {language === 'hi' ? t.taglineHindi : 'देखो, खेलो, जुड़ो और कमाओ!'}
              </p>
            </div>
          )}
        </button>

        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition shrink-0"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Live Balance Card (hidden when collapsed) */}
      {!collapsed && (
        <div className="px-4 pt-4 pb-2">
          <button
            onClick={() => setActiveTab('wallet')}
            className="w-full text-left rounded-2xl bg-gradient-to-br from-slate-800/90 to-indigo-950/90 border border-white/10 p-3.5 hover:border-brand-light/50 transition tap-scale"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                {t.sidebar.balanceTitle}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="flex items-center gap-1 text-gold-light font-extrabold text-base leading-none">
                  <Coins className="w-4 h-4 text-gold" />
                  {xp.toLocaleString('en-IN')}
                </p>
                <span className="text-[10px] text-slate-400 font-medium">{t.sidebar.xpEarned}</span>
              </div>
              <div className="h-7 w-px bg-white/10" />
              <div>
                <p className="flex items-center gap-0.5 text-emerald-300 font-extrabold text-base leading-none">
                  <IndianRupee className="w-3.5 h-3.5" />
                  {cash}
                </p>
                <span className="text-[10px] text-slate-400 font-medium">{t.sidebar.cashEarned}</span>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {t.sidebar.menuLabel}
          </p>
        )}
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
              aria-current={isActive ? 'page' : undefined}
              title={label}
              className={`w-full flex items-center ${
                collapsed ? 'justify-center px-0' : 'gap-3 px-3.5'
              } py-2.5 rounded-xl text-sm transition-all duration-200 tap-scale ${
                isActive
                  ? 'bg-gradient-to-r from-brand to-indigo-600 text-white font-bold shadow-glow-purple'
                  : 'text-slate-300 hover:text-white hover:bg-white/5 font-medium'
              }`}
            >
              <Icon className={`w-[19px] h-[19px] shrink-0 ${isActive ? 'stroke-[2.4px]' : 'stroke-[1.9px]'}`} />
              {!collapsed && <span>{label}</span>}
              {!collapsed && id === 'games' && !isActive && (
                <span className="ml-auto px-1.5 py-0.5 rounded-md bg-gold/20 text-gold-light text-[9.5px] font-extrabold">
                  HOT
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Mode Switchers: Business / Switch Mode */}
      <div className="px-3 pt-3 pb-3 border-t border-white/10 space-y-2">
        {!collapsed && (
          <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {language === 'hi' ? 'बिज़नेस / मोड बदलें' : 'Business / Switch Mode'}
          </p>
        )}
        <button
          onClick={() => {
            setActiveTab(activeTab === 'advertiser' ? 'home' : 'advertiser');
          }}
          title={t.advertiserPage.switchToAdvertiser}
          className={`w-full flex items-center justify-center gap-2 py-2.5 ${
            collapsed ? 'px-0' : 'px-3'
          } rounded-xl text-xs font-extrabold transition-all tap-scale border ${
            activeTab === 'advertiser'
              ? 'bg-gold text-navy border-gold shadow-glow-gold'
              : 'bg-white/10 text-gold-light border-gold/30 hover:bg-gold hover:text-navy'
          }`}
        >
          <Briefcase className="w-4 h-4 shrink-0" />
          {!collapsed && (
            <span className="truncate">
              {activeTab === 'advertiser'
                ? t.advertiserPage.switchToUser
                : t.advertiserPage.switchToAdvertiser}
            </span>
          )}
        </button>

        <button
          onClick={() => {
            setActiveTab(activeTab === 'admin' ? 'home' : 'admin');
          }}
          title={t.adminPage.switchToAdmin}
          className={`w-full flex items-center justify-center gap-2 py-2.5 ${
            collapsed ? 'px-0' : 'px-3'
          } rounded-xl text-xs font-extrabold transition-all tap-scale border ${
            activeTab === 'admin'
              ? 'bg-emerald-500 text-navy border-emerald-400 shadow-md'
              : 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30 hover:bg-emerald-500 hover:text-navy'
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          {!collapsed && (
            <span className="truncate">
              {activeTab === 'admin' ? t.adminPage.switchToUser : t.adminPage.switchToAdmin}
            </span>
          )}
        </button>
      </div>

      {/* Bottom User Card */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={() => setActiveTab('profile')}
          className={`w-full flex items-center ${
            collapsed ? 'justify-center' : 'gap-3'
          } p-2 rounded-xl hover:bg-white/5 transition tap-scale text-left`}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-light to-gold flex items-center justify-center font-extrabold text-sm text-navy shrink-0">
            {initials}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{userProfile.name}</p>
              <p className="text-[10.5px] text-gold-light font-semibold flex items-center gap-1 mt-0.5">
                <Flame className="w-3 h-3 fill-gold text-gold" />
                {streakDays} {t.sidebar.streakPill}
              </p>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
