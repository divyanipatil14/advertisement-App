import React from 'react';
import {
  Flame,
  Sparkles,
  Trophy,
  Coins,
  Wallet,
  TrendingUp,
  Clapperboard,
  ShoppingBag,
  Briefcase,
  Gamepad2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { USER_PROFILE } from '../../data/mockData';

export default function WelcomeBanner() {
  const {
    language,
    t,
    xp,
    cash,
    totalEarnings,
    todayEarnings,
    streakDays,
    setActiveTab,
    userProfile,
  } = useApp();
  const up = t.upgrade;

  const xpGoal = USER_PROFILE.xpGoal;
  const remaining = Math.max(0, xpGoal - xp);
  const progress = Math.min(100, Math.round((xp / xpGoal) * 100));

  return (
    <section className="px-4 lg:px-0 pt-4 lg:pt-0 space-y-4">
      {/* ANIMATED FRONT HERO BANNER: Explains clearly what AdMitra is */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 sm:p-6 lg:p-7 text-white shadow-xl border border-white/10">
        {/* Decorative animated background blobs & shimmer */}
        <div className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-brand-light/30 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-14 -left-10 w-44 h-44 rounded-full bg-gold/25 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Brand Identity + Value Prop + CTAs */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10.5px] font-extrabold text-gold-light">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {up.heroPlatformBadge}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-extrabold">
                <TrendingUp className="w-3 h-3" />
                {up.todayEarningsLabel}: +₹{todayEarnings}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-tight leading-[1.18]">
              {up.heroHeadline}
            </h1>
            <p className="text-xs sm:text-[13.5px] text-slate-200/95 leading-relaxed max-w-2xl">
              {up.heroSub}
            </p>

            {/* Quick Action CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('reels')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold hover:bg-gold-light text-navy text-xs font-extrabold shadow-glow-gold transition tap-scale"
              >
                <Clapperboard className="w-3.5 h-3.5" />
                <span>{up.heroCtaEarn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('shopping')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-extrabold backdrop-blur-md transition tap-scale"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-gold-light" />
                <span>{up.heroCtaShop}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('advertiser')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy/60 hover:bg-navy border border-brand-light/40 text-slate-100 text-xs font-extrabold transition tap-scale"
              >
                <Briefcase className="w-3.5 h-3.5 text-brand-light" />
                <span>{up.heroCtaBiz}</span>
              </button>
            </div>
          </div>

          {/* Right: Animated Floating Ecosystem Showcase (Desktop & Tablet visual) */}
          <div className="hidden lg:flex lg:col-span-4 justify-center items-center relative h-44">
            <div className="w-full max-w-[260px] space-y-2.5">
              <div className="animate-float-slow flex items-center gap-3 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-3 shadow-lg">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-light to-indigo-600 flex items-center justify-center shrink-0">
                  <Clapperboard className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-white truncate">
                    {language === 'hi' ? 'रील्स और मिनी-सिनेमा' : 'Reels & Mini-Cinema'}
                  </p>
                  <p className="text-[10px] text-gold-light font-semibold">
                    {language === 'hi' ? '+5 से +25 XP / वीडियो' : '+5 to +25 XP / video'}
                  </p>
                </div>
              </div>

              <div className="animate-float-delayed ml-6 flex items-center gap-3 rounded-2xl bg-white/12 backdrop-blur-md border border-gold/40 p-3 shadow-lg">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-orange-500 text-navy flex items-center justify-center shrink-0">
                  <Gamepad2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-white truncate">
                    {language === 'hi' ? 'क्विज़ और फ्री पोल' : 'Quizzes & Free Polls'}
                  </p>
                  <p className="text-[10px] text-emerald-300 font-semibold">
                    {language === 'hi' ? '100% फ्री • कोई सट्टा नहीं' : '100% Free • No Betting'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-bold text-slate-300 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {language === 'hi'
                    ? 'वेरीफाइड रिवॉर्ड्स • एंटी-फ्रॉड सुरक्षा'
                    : 'Verified Rewards • Anti-Fraud Protected'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROMINENT TOP SUMMARY CARD: 3 Clearly Separated Balances + Streak + XP Bar */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-brand shrink-0" />
            <p className="text-sm font-extrabold text-navy truncate">
              {t.welcomeBack} {userProfile.name.split(' ')[0]}!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-extrabold">
              <TrendingUp className="w-3 h-3" />
              {up.todayEarningsLabel}: +₹{todayEarnings}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-soft border border-amber-200 text-amber-800 text-[10.5px] font-extrabold">
              <Flame className="w-3 h-3 fill-gold text-gold" />
              {streakDays} {up.dayStreakLabel}
            </span>
          </div>
        </div>

        {/* 3 Clearly Separated Balance Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* 1. Coins / XP Points */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-gold-soft/60 to-white border border-amber-200/90 p-3.5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-gold-light to-amber-500 text-navy flex items-center justify-center shadow-glow-gold shrink-0">
              <Coins className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold text-slate-600 truncate">{up.coinsLabel}</p>
              <p className="text-lg font-extrabold text-amber-700 leading-tight tabular-nums">
                {xp.toLocaleString('en-IN')} XP
              </p>
              <p className="text-[10px] font-medium text-slate-500 truncate">{up.coinsNote}</p>
            </div>
          </div>

          {/* 2. Total Earnings (₹) */}
          <div className="rounded-2xl bg-gradient-to-br from-brand-soft/60 via-white to-white border border-violet-200/90 p-3.5 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-light to-indigo-700 text-white flex items-center justify-center shadow-glow-purple shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold text-slate-600 truncate">{up.totalEarningsLabel}</p>
              <p className="text-lg font-extrabold text-brand leading-tight tabular-nums">
                ₹{totalEarnings.toFixed(2)}
              </p>
              <p className="text-[10px] font-medium text-slate-500 truncate">{up.totalEarningsNote}</p>
            </div>
          </div>

          {/* 3. Redeemable Balance (₹) */}
          <button
            type="button"
            onClick={() => setActiveTab('wallet')}
            className="text-left rounded-2xl bg-gradient-to-br from-navy via-slate-900 to-emerald-950 border border-emerald-500/30 p-3.5 flex items-center gap-3 text-white hover:brightness-110 transition tap-scale"
          >
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-bold text-slate-300 truncate">{up.redeemableLabel}</p>
              <p className="text-lg font-extrabold text-emerald-300 leading-tight tabular-nums">
                ₹{cash.toFixed(2)}
              </p>
              <p className="text-[10px] font-medium text-slate-300/80 truncate">{up.redeemableNote}</p>
            </div>
          </button>
        </div>

        {/* XP Progress Bar */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-extrabold text-navy flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-gold" />
              {t.levelLabel} {USER_PROFILE.level}
            </span>
            <span className="font-semibold text-slate-500">
              {remaining > 0 ? (
                <>
                  <span className="text-brand font-extrabold">{remaining} XP</span> {t.nextReward}
                </>
              ) : (
                <span className="text-emerald-600 font-extrabold">Silver Cashback Unlocked! 🎉</span>
              )}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand via-gold to-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
