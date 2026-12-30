import React, { useEffect, useState } from 'react';
import { X, Play, Pause, BadgeCheck, Coins, CheckCircle2, Eye, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MiniCinemaModal() {
  const {
    language,
    t,
    activeCinemaVideo,
    setActiveCinemaVideo,
    watchedCinemaIds,
    claimCinemaXp,
  } = useApp();

  const mc = t.miniCinema;
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (activeCinemaVideo) {
      setIsPlaying(true);
      setProgress(0);
    }
  }, [activeCinemaVideo]);

  useEffect(() => {
    if (!activeCinemaVideo || !isPlaying || progress >= 100) return;
    const timer = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 2.5));
    }, 150);
    return () => clearInterval(timer);
  }, [activeCinemaVideo, isPlaying, progress]);

  if (!activeCinemaVideo) return null;

  const video = activeCinemaVideo;
  const isClaimed = watchedCinemaIds.includes(video.id);
  const canClaim = progress >= 100 && !isClaimed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className="fixed inset-0" onClick={() => setActiveCinemaVideo(null)} />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in flex flex-col max-h-[92vh]">
        {/* Widescreen 16:9 Player Stage */}
        <div
          className="relative aspect-video w-full bg-navy cursor-pointer shrink-0 overflow-hidden"
          onClick={() => setIsPlaying((p) => !p)}
        >
          <img
            src={video.image}
            alt={video.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isPlaying ? 'scale-105' : 'scale-100 opacity-85'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/50" />

          {/* Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveCinemaVideo(null);
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Sponsor Pill */}
          {video.isSponsored && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold text-navy text-[10px] font-extrabold shadow">
              <BadgeCheck className="w-3.5 h-3.5" />
              {mc.sponsoredBy} {video.sponsorBrand}
            </span>
          )}

          {/* Play/Pause Center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {(!isPlaying || progress < 15) && (
              <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-2xl">
                {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-1" />}
              </div>
            )}
          </div>

          {/* Bottom Progress */}
          <div className="absolute bottom-0 inset-x-0 px-3 pb-2.5 pt-6 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center justify-between text-[10.5px] font-bold text-white mb-1.5">
              <span>{isPlaying ? (progress >= 100 ? 'Preview complete' : 'Playing preview...') : mc.pauseLabel}</span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3 text-gold-light" />
                {video.duration}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-light via-gold to-emerald-400 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Details & XP Reward Footer */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="px-2.5 py-0.5 rounded-full bg-brand-soft text-brand">
              {language === 'hi' ? video.genreHi : video.genre}
            </span>
            <span className="text-slate-500">{video.creator}</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Eye className="w-3.5 h-3.5" />
              {video.views} {mc.views}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-navy leading-snug">
            {language === 'hi' ? video.titleHi : video.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {language === 'hi' ? video.descHi : video.desc}
          </p>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-slate-500">
              {isClaimed ? mc.claimedBtn : mc.watchingNote}
            </p>
            <button
              type="button"
              disabled={!canClaim}
              onClick={() => claimCinemaXp(video)}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition tap-scale ${
                isClaimed
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                  : canClaim
                    ? 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-glow-purple hover:brightness-105'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isClaimed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  {mc.claimedBtn}
                </>
              ) : (
                <>
                  <Coins className="w-4 h-4 text-gold-light" />
                  {canClaim ? `${mc.claimRewardBtn} (+${video.xpReward} XP)` : `${Math.round(progress)}% • +${video.xpReward} XP`}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
