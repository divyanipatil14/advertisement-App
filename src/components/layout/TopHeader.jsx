import React, { useState } from 'react';
import { Bell, ChevronDown, Coins, IndianRupee, MapPin, Sparkles, CheckCheck, X, Briefcase, ShieldCheck, Home, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function TopHeader() {
  const [showModeMenu, setShowModeMenu] = useState(false);
  const {
    language,
    toggleLanguage,
    t,
    selectedCity,
    setShowCityModal,
    xp,
    cash,
    activeTab,
    setActiveTab,
    unreadCount,
    showNotifications,
    setShowNotifications,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  const formattedXp = xp.toLocaleString('en-IN');

  const isAdvertiser = activeTab === 'advertiser';
  const isAdmin = activeTab === 'admin';
  const desktopTitle =
    activeTab === 'games'
      ? t.gamesPage.title
      : activeTab === 'reels'
        ? t.reelsPage.title
        : activeTab === 'wallet'
          ? t.walletPage.title
          : activeTab === 'profile'
            ? t.profilePage.title
            : isAdvertiser
              ? t.advertiserPage.title
              : isAdmin
                ? t.adminPage.title
                : activeTab === 'home'
                  ? t.nav.home
                  : t.nav[activeTab] || t.brandName;

  return (
    <header className="sticky top-0 z-30 bg-navy lg:bg-white/95 lg:backdrop-blur-md text-white lg:text-navy shadow-md lg:shadow-sm lg:border-b lg:border-slate-200/80">
      {/* MOBILE HEADER (< lg) */}
      <div className="lg:hidden">
        {/* Row 1: Brand Logo, EN/हि Toggle, Notification Bell */}
        <div className="px-4 pt-3.5 pb-2 flex items-center justify-between gap-2">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 tap-scale focus:outline-none"
            aria-label="AdMitra Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-light via-brand to-indigo-700 flex items-center justify-center shadow-glow-purple relative">
              <span className="font-extrabold text-white text-lg leading-none tracking-tight">A</span>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold ring-2 ring-navy" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 leading-none">
                <span className="text-[17px] font-extrabold tracking-tight text-white">
                  Ad<span className="text-gold-light">Mitra</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-300 font-medium mt-0.5 leading-none">
                {language === 'hi' ? t.taglineHindi : 'देखो, खेलो, जुड़ो और कमाओ!'}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            {/* Unified Mobile Mode Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setShowModeMenu((prev) => !prev)}
                className={`h-9 px-2.5 rounded-full border flex items-center gap-1 text-[10.5px] font-extrabold transition tap-scale ${
                  isAdmin
                    ? 'bg-emerald-500 text-navy border-emerald-400'
                    : isAdvertiser
                      ? 'bg-gold text-navy border-gold'
                      : 'bg-navy-light border-white/15 text-slate-200 hover:bg-slate-700'
                }`}
                aria-label="Switch App Mode"
              >
                {isAdmin ? (
                  <ShieldCheck className="w-3.5 h-3.5" />
                ) : isAdvertiser ? (
                  <Briefcase className="w-3.5 h-3.5" />
                ) : (
                  <Home className="w-3.5 h-3.5 text-gold-light" />
                )}
                <span>{isAdmin ? 'Admin' : isAdvertiser ? 'Biz' : 'Mode'}</span>
                <ChevronDown className="w-3 h-3 opacity-80" />
              </button>

              {showModeMenu && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowModeMenu(false)} />
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white text-navy shadow-2xl border border-slate-100 overflow-hidden z-40 animate-fade-in">
                    {[
                      {
                        id: 'home',
                        label: language === 'hi' ? 'यूज़र ऐप' : 'User Mode',
                        icon: Home,
                        active: !isAdvertiser && !isAdmin,
                        accent: 'text-brand',
                      },
                      {
                        id: 'advertiser',
                        label: t.advertiserPage.switchToAdvertiser,
                        icon: Briefcase,
                        active: isAdvertiser,
                        accent: 'text-amber-600',
                      },
                      {
                        id: 'admin',
                        label: t.adminPage.switchToAdmin,
                        icon: ShieldCheck,
                        active: isAdmin,
                        accent: 'text-emerald-600',
                      },
                    ].map(({ id, label, icon: Icon, active, accent }) => (
                      <button
                        key={id}
                        onClick={() => {
                          setActiveTab(id);
                          setShowModeMenu(false);
                        }}
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-bold transition ${
                          active ? 'bg-slate-100 text-navy' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${accent}`} />
                          {label}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 text-brand stroke-[3px]" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <LanguageToggle language={language} toggleLanguage={toggleLanguage} mobile />
            <NotificationBell
              t={t}
              language={language}
              unreadCount={unreadCount}
              showNotifications={showNotifications}
              setShowNotifications={setShowNotifications}
              notifications={notifications}
              markAllNotificationsRead={markAllNotificationsRead}
              mobile
            />
          </div>
        </div>

        {/* Row 2: City Selector Pill & Wallet Quick-Badge */}
        <div className="px-4 pb-3 pt-1 flex items-center justify-between gap-2">
          <button
            onClick={() => setShowCityModal(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 transition tap-scale max-w-[46%]"
          >
            <MapPin className="w-3.5 h-3.5 text-gold-light shrink-0" />
            <span className="text-[11px] font-semibold text-white truncate">
              {language === 'hi' ? selectedCity.nameHi : selectedCity.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-300 shrink-0" />
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className="flex items-center bg-navy-deep/80 border border-white/10 rounded-full px-1 py-1 gap-1 hover:border-gold/40 transition tap-scale shrink-0"
            aria-label="Open Wallet"
          >
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/15 text-gold-light text-[11px] font-extrabold">
              <Coins className="w-3.5 h-3.5 text-gold" />
              {formattedXp} <span className="text-[9px] font-bold opacity-90">{t.xpLabel}</span>
            </span>
            <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold">
              <IndianRupee className="w-3 h-3" />
              {cash}
            </span>
          </button>
        </div>
      </div>

      {/* DESKTOP HEADER (lg+) */}
      <div className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-6 xl:px-8 h-16 gap-4">
        <div className="min-w-0 flex items-center gap-3">
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold text-navy tracking-tight leading-none truncate">
              {desktopTitle}
            </h1>
            <p className="text-[11px] text-slate-500 font-medium mt-1 truncate">
              {language === 'hi' ? t.taglineHindi : t.tagline}
            </p>
          </div>
          {isAdmin && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-emerald-300 text-[10.5px] font-extrabold whitespace-nowrap shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              {t.adminPage.roleBadge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* City Selector Pill */}
          <button
            onClick={() => setShowCityModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-navy transition tap-scale"
          >
            <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
            <span className="text-xs font-bold whitespace-nowrap">
              {language === 'hi' ? selectedCity.nameHi : selectedCity.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          </button>

          {/* Wallet Quick-Badge */}
          <button
            onClick={() => setActiveTab('wallet')}
            className="flex items-center bg-navy text-white rounded-full px-1.5 py-1 gap-1.5 hover:bg-navy-light transition tap-scale shadow-sm"
            aria-label="Open Wallet"
          >
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold/20 text-gold-light text-xs font-extrabold">
              <Coins className="w-3.5 h-3.5 text-gold" />
              {formattedXp} <span className="text-[10px] font-bold opacity-90">{t.xpLabel}</span>
            </span>
            <span className="flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold">
              <IndianRupee className="w-3.5 h-3.5" />
              {cash}
            </span>
          </button>

          {/* Bilingual EN / हि Toggle */}
          <LanguageToggle language={language} toggleLanguage={toggleLanguage} />

          {/* Notification Bell */}
          <NotificationBell
            t={t}
            language={language}
            unreadCount={unreadCount}
            showNotifications={showNotifications}
            setShowNotifications={setShowNotifications}
            notifications={notifications}
            markAllNotificationsRead={markAllNotificationsRead}
          />
        </div>
      </div>
    </header>
  );
}

function LanguageToggle({ language, toggleLanguage, mobile = false }) {
  return (
    <button
      onClick={toggleLanguage}
      className={`flex items-center rounded-full p-0.5 tap-scale text-[11px] font-bold border ${
        mobile
          ? 'bg-navy-light border-white/10'
          : 'bg-slate-100 border-slate-200'
      }`}
      aria-label="Toggle Language English or Hindi"
    >
      <span
        className={`px-2 py-1 rounded-full transition-all duration-200 ${
          language === 'en'
            ? 'bg-brand text-white shadow-sm'
            : mobile
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-500 hover:text-navy'
        }`}
      >
        EN
      </span>
      <span
        className={`px-2 py-1 rounded-full transition-all duration-200 ${
          language === 'hi'
            ? 'bg-brand text-white shadow-sm'
            : mobile
              ? 'text-slate-300 hover:text-white'
              : 'text-slate-500 hover:text-navy'
        }`}
      >
        हि
      </span>
    </button>
  );
}

function NotificationBell({
  t,
  language,
  unreadCount,
  showNotifications,
  setShowNotifications,
  notifications,
  markAllNotificationsRead,
  mobile = false,
}) {
  return (
    <div className="relative">
      <button
        onClick={() => setShowNotifications((prev) => !prev)}
        className={`w-9 h-9 rounded-full border flex items-center justify-center transition tap-scale ${
          mobile
            ? 'bg-navy-light border-white/10 text-slate-200 hover:text-white hover:bg-slate-700/80'
            : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
        }`}
        aria-label="Notifications"
      >
        <Bell className="w-[18px] h-[18px]" />
        {unreadCount > 0 && (
          <span
            className={`absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-gold text-navy text-[10px] font-extrabold flex items-center justify-center ring-2 ${
              mobile ? 'ring-navy' : 'ring-white'
            }`}
          >
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white text-navy rounded-2xl shadow-2xl border border-slate-100 z-40 overflow-hidden animate-fade-in">
            <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold text-xs text-navy">
                <Sparkles className="w-3.5 h-3.5 text-brand" />
                <span>{t.notifications}</span>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-semibold text-brand flex items-center gap-0.5 hover:underline"
                  >
                    <CheckCheck className="w-3 h-3" />
                    {t.markAllRead}
                  </button>
                )}
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-navy"
                  aria-label="Close notifications"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`px-3.5 py-2.5 text-left transition ${
                    item.unread ? 'bg-brand-soft/40' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-navy leading-snug">
                      {language === 'hi' ? item.titleHi : item.title}
                    </p>
                    {item.unread && <span className="w-2 h-2 mt-1 rounded-full bg-brand shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {language === 'hi' ? item.descHi : item.desc}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
