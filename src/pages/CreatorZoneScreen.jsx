import React from 'react';
import {
  Sparkles,
  Eye,
  Users,
  IndianRupee,
  Upload,
  BadgeCheck,
  CheckCircle2,
  MapPin,
  Clapperboard,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CREATOR_COLLABS } from '../data/upgradeData';

export default function CreatorZoneScreen() {
  const {
    language,
    t,
    userProfile,
    reelsList,
    setShowUploadReelModal,
    appliedCollabIds,
    applyBrandCollab,
    setActiveTab,
  } = useApp();
  const up = t.upgrade;

  const myReels = reelsList.filter((r) => r.creator === userProfile.handle);
  const totalViews = 48620 + myReels.length * 1450;
  const eligibleEarnings = 1850 + myReels.length * 120;

  return (
    <div className="animate-fade-in w-full px-4 lg:px-6 xl:px-8 pt-4 lg:py-5 space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 sm:p-6 text-white shadow-lg">
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/25 blur-2xl" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase mb-2">
              <Sparkles className="w-3 h-3" />
              {userProfile.handle}
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-tight">
              {up.creatorZoneTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
              {up.creatorZoneSub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowUploadReelModal(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gold hover:bg-gold-light text-navy text-xs sm:text-sm font-extrabold shadow-glow-gold transition tap-scale shrink-0"
          >
            <Upload className="w-4 h-4 stroke-[2.5px]" />
            <span>{up.uploadReelCta}</span>
          </button>
        </div>
      </div>

      {/* Creator Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">{up.totalViews}</p>
            <p className="text-2xl font-extrabold text-navy tabular-nums mt-0.5">
              {totalViews.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gold-soft text-amber-700 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">{up.followers}</p>
            <p className="text-2xl font-extrabold text-navy tabular-nums mt-0.5">
              {userProfile.followers.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-navy via-slate-900 to-emerald-950 border border-emerald-500/30 text-white shadow-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-300">{up.eligibleEarnings}</p>
            <p className="text-2xl font-extrabold text-emerald-300 tabular-nums mt-0.5">
              ₹{eligibleEarnings.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Collaborations */}
      <div className="space-y-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-navy flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-brand" />
            {up.collabsTitle}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">{up.collabsSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {CREATOR_COLLABS.map((col) => {
            const isApplied = appliedCollabIds.includes(col.id);
            return (
              <div
                key={col.id}
                className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`bg-gradient-to-r ${col.accent} text-white px-4 py-3.5`}>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase">
                      <span className="px-2 py-0.5 rounded-full bg-white/20">{col.category}</span>
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3" />
                        {col.city}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold mt-2">{col.brand}</h3>
                    <p className="text-[11px] text-slate-200 mt-0.5">
                      {language === 'hi' ? col.titleHi : col.title}
                    </p>
                  </div>

                  <div className="p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-500">Payout</span>
                      <span className="font-extrabold text-emerald-700">
                        {language === 'hi' ? col.payoutHi : col.payout}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">Deliverable</span>
                      <span className="font-bold text-navy text-right">
                        {language === 'hi' ? col.deliverableHi : col.deliverable}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-500">Eligibility</span>
                      <span className="px-2 py-0.5 rounded-full bg-brand-soft text-brand text-[10.5px] font-extrabold">
                        {col.minFollowers}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    type="button"
                    disabled={isApplied}
                    onClick={() => applyBrandCollab(col)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-2xl text-xs font-extrabold transition tap-scale ${
                      isApplied
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                        : 'bg-navy hover:bg-brand text-white'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        {up.appliedBtn}
                      </>
                    ) : (
                      up.applyBtn
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Reels Preview Bar */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <Clapperboard className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-navy">
              {language === 'hi' ? 'आपकी रील्स देखें' : 'Your Uploaded Reels'} ({myReels.length})
            </h3>
            <p className="text-[11px] text-slate-500 truncate">
              {language === 'hi'
                ? 'नई रील अपलोड करके +15 XP क्रिएटर बोनस पाएं।'
                : 'Earn +15 XP Creator Bonus on every reel upload.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('reels')}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-brand-soft hover:text-brand text-navy text-xs font-extrabold transition tap-scale"
        >
          {language === 'hi' ? 'रील्स खोलें' : 'Open Reels'}
        </button>
      </div>
    </div>
  );
}
