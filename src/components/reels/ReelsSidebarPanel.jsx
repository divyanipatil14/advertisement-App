import React from 'react';
import { Upload, Flame, Eye, Coins, CheckCircle2, Sparkles, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReelsSidebarPanel({ reels, activeIndex, onSelectIndex }) {
  const { language, t, setShowUploadReelModal, claimedReelXpIds } = useApp();
  const rp = t.reelsPage;

  return (
    <aside className="flex flex-col gap-4 w-full">
      {/* Quick Upload Card */}
      <div className="rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 text-white shadow-lg relative overflow-hidden">
        <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gold/25 blur-2xl" />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase tracking-wide mb-2.5">
            <Sparkles className="w-3 h-3" />
            +15 XP Bonus
          </span>
          <h3 className="text-lg font-extrabold leading-tight">{rp.quickUploadTitle}</h3>
          <p className="text-xs text-slate-200/90 mt-1.5 leading-relaxed">{rp.quickUploadSub}</p>
          <button
            onClick={() => setShowUploadReelModal(true)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-white text-navy hover:bg-gold-soft text-xs font-extrabold transition tap-scale shadow-md"
          >
            <Upload className="w-4 h-4 text-brand" />
            {rp.uploadReelTitle}
          </button>
        </div>
      </div>

      {/* Up Next & Trending List */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-soft text-brand flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-navy">{rp.upNext}</h3>
          </div>
          <span className="text-[11px] font-bold text-slate-400">{reels.length} reels</span>
        </div>

        <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100">
          {reels.map((reel, idx) => {
            const isCurrent = idx === activeIndex;
            const isClaimed = claimedReelXpIds.includes(reel.id);

            return (
              <button
                key={reel.id}
                onClick={() => onSelectIndex(idx)}
                className={`w-full p-3 flex items-center gap-3 text-left transition ${
                  isCurrent ? 'bg-brand-soft/55' : 'hover:bg-slate-50'
                }`}
              >
                <div className="relative w-12 h-16 rounded-xl overflow-hidden bg-navy shrink-0 shadow-sm">
                  <img src={reel.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <Play
                      className={`w-4 h-4 ${
                        isCurrent ? 'text-gold-light fill-gold-light' : 'text-white fill-white'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-extrabold text-navy truncate">
                      {reel.creator}
                    </span>
                    {reel.isSponsored && (
                      <span
                        className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9.5px] font-extrabold ${
                          isClaimed
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gold-soft text-gold-dark'
                        }`}
                      >
                        {isClaimed ? (
                          <CheckCircle2 className="w-2.5 h-2.5" />
                        ) : (
                          <Coins className="w-2.5 h-2.5" />
                        )}
                        {isClaimed ? 'Done' : `+${reel.xpReward || 5} XP`}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-snug">
                    {language === 'hi' ? reel.captionHi : reel.caption}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                    <span className="inline-flex items-center gap-0.5">
                      <Eye className="w-3 h-3" />
                      {reel.views}
                    </span>
                    <span>•</span>
                    <span>{reel.duration}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
