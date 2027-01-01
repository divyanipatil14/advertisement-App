import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Heart,
  MessageCircle,
  Share2,
  MoreVertical,
  Flag,
  EyeOff,
  Coins,
  CheckCircle2,
  Sparkles,
  Check,
  Plus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ReelCard({ reel, isActive = true, isMuted, onToggleMute, className = '' }) {
  const {
    language,
    t,
    likedReelIds,
    toggleLikeReel,
    followedCreators,
    toggleFollowCreator,
    claimedReelXpIds,
    claimReelXp,
    reelCommentsMap,
    setActiveCommentReelId,
    showToast,
  } = useApp();

  const rp = t.reelsPage;
  const isLiked = likedReelIds.includes(reel.id);
  const isFollowing = followedCreators.includes(reel.creator);
  const isXpClaimed = claimedReelXpIds.includes(reel.id);
  const commentsCount = (reelCommentsMap[reel.id] || []).length;
  const likeCount = reel.likes + (isLiked ? 1 : 0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [showPlayPulse, setShowPlayPulse] = useState(false);
  const [showReportMenu, setShowReportMenu] = useState(false);
  const lastTapRef = useRef(0);

  // Reset playback state when active reel changes
  useEffect(() => {
    setProgress(0);
    setShowReportMenu(false);
    setIsPlaying(isActive);
  }, [reel.id, isActive]);

  // Simulated watch progress bar
  useEffect(() => {
    if (!isActive || !isPlaying) return;

    const tickMs = 100;
    const step = reel.isSponsored ? 2 : 1.25; // ~5s for sponsored, ~8s loop for regular

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          return reel.isSponsored ? 100 : 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [isActive, isPlaying, reel.id, reel.isSponsored]);

  // Reward XP safely outside the setProgress updater callback
  useEffect(() => {
    if (progress >= 100 && reel.isSponsored && !isXpClaimed) {
      claimReelXp(reel.id, reel.xpReward || 5);
    }
  }, [progress, reel.isSponsored, reel.id, reel.xpReward, isXpClaimed, claimReelXp]);

  const handleSurfaceTap = () => {
    if (showReportMenu) {
      setShowReportMenu(false);
      return;
    }

    const now = Date.now();
    if (now - lastTapRef.current < 260) {
      // Double-tap -> Like with heart burst
      if (!isLiked) toggleLikeReel(reel.id);
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 720);
    } else {
      // Single-tap -> Play/Pause toggle
      setIsPlaying((prev) => !prev);
      setShowPlayPulse(true);
      setTimeout(() => setShowPlayPulse(false), 500);
    }
    lastTapRef.current = now;
  };

  const handleShare = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(`https://admitra.app/reels/${reel.id}`);
    } catch {
      // silent fallback
    }
    showToast(rp.shareCopied, 'success');
  };

  const formatCount = (n) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    return String(n);
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-navy select-none ${
        reel.isSponsored ? 'ring-2 ring-inset ring-gold/75 shadow-[inset_0_0_32px_rgba(245,158,11,0.2)]' : ''
      } ${className}`}
      onClick={handleSurfaceTap}
    >
      {/* Background Video Thumbnail with subtle motion while playing */}
      <img
        src={reel.image}
        alt={reel.caption}
        className={`w-full h-full object-cover transition-transform duration-500 ${
          isPlaying && isActive ? 'animate-kenburns' : 'scale-100'
        }`}
        draggable={false}
      />

      {/* Rich Readability Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/15 to-navy/50" />

      {/* TOP BAR: Sponsored Badge + Mute/Unmute */}
      <div className="absolute top-3.5 inset-x-3.5 flex items-start justify-between gap-2 z-20">
        <div className="flex flex-col items-start gap-1.5">
          {reel.isSponsored ? (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-lg border ${
                isXpClaimed
                  ? 'bg-emerald-500/90 text-white border-emerald-300/60'
                  : 'bg-gradient-to-r from-brand via-amber-500 to-brand text-white border-gold-light/60 animate-shimmer'
              }`}
            >
              {isXpClaimed ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {rp.sponsoredBadge} • {rp.xpClaimed}
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                  <span>
                    {t.upgrade.sponsoredEligible} • +{reel.xpReward || 5} XP
                  </span>
                </>
              )}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-white/90 text-[10.5px] font-bold border border-white/15">
              {reel.views} {rp.views}
            </span>
          )}

          {reel.isSponsored && reel.sponsorBrand && (
            <span className="px-2 py-0.5 rounded-md bg-black/45 backdrop-blur-sm text-[10px] font-semibold text-gold-light">
              {reel.sponsorBrand}
            </span>
          )}
        </div>

        {/* Mute / Unmute Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute();
          }}
          className="w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/65 transition tap-scale"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* CENTER PLAY / PAUSE OVERLAY */}
      {(!isPlaying || showPlayPulse) && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-2xl animate-fade-in">
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-white" />
            ) : (
              <Play className="w-7 h-7 fill-white ml-1" />
            )}
          </div>
          {!isPlaying && (
            <span className="mt-2 px-2.5 py-0.5 rounded-full bg-black/50 text-white text-[10.5px] font-semibold backdrop-blur-sm">
              {rp.tapToPlay}
            </span>
          )}
        </div>
      )}

      {/* DOUBLE-TAP HEART BURST */}
      {showHeartBurst && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
          <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-2xl animate-heart-burst" />
        </div>
      )}

      {/* RIGHT-SIDE VERTICAL ACTION BAR */}
      <div
        className="absolute right-3 bottom-28 lg:bottom-16 flex flex-col items-center gap-4 z-20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Like Button */}
        <button
          onClick={() => toggleLikeReel(reel.id)}
          className="flex flex-col items-center gap-1 tap-scale focus:outline-none"
          aria-label="Like reel"
        >
          <div
            className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-200 ${
              isLiked
                ? 'bg-rose-500/25 border-rose-400 text-rose-500 scale-110'
                : 'bg-black/40 border-white/20 text-white hover:bg-black/60'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </div>
          <span className="text-[11px] font-extrabold text-white drop-shadow">
            {formatCount(likeCount)}
          </span>
        </button>

        {/* Comment Button */}
        <button
          onClick={() => setActiveCommentReelId(reel.id)}
          className="flex flex-col items-center gap-1 tap-scale focus:outline-none"
          aria-label="Open comments"
        >
          <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition">
            <MessageCircle className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-extrabold text-white drop-shadow">
            {commentsCount}
          </span>
        </button>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-1 tap-scale focus:outline-none"
          aria-label="Share reel"
        >
          <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition">
            <Share2 className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-white/90 drop-shadow">Share</span>
        </button>

        {/* Report Menu */}
        <div className="relative">
          <button
            onClick={() => setShowReportMenu((prev) => !prev)}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition tap-scale"
            aria-label="More options"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showReportMenu && (
            <div className="absolute right-11 bottom-0 w-40 rounded-2xl bg-white text-navy shadow-2xl border border-slate-100 overflow-hidden animate-fade-in">
              <button
                onClick={() => {
                  setShowReportMenu(false);
                  showToast(rp.reportedToast, 'info');
                }}
                className="w-full px-3 py-2.5 text-left text-xs font-bold flex items-center gap-2 hover:bg-rose-50 text-rose-600 transition"
              >
                <Flag className="w-3.5 h-3.5" />
                {rp.reportReel}
              </button>
              <button
                onClick={() => {
                  setShowReportMenu(false);
                  showToast(rp.hiddenToast, 'info');
                }}
                className="w-full px-3 py-2.5 text-left text-xs font-bold flex items-center gap-2 hover:bg-slate-100 text-slate-700 border-t border-slate-100 transition"
              >
                <EyeOff className="w-3.5 h-3.5" />
                {rp.notInterested}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM-LEFT INFO: Creator, Follow, Caption, Category Tag */}
      <div
        className="absolute left-3.5 right-16 bottom-20 lg:bottom-6 z-20 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 mb-2">
          <div
            className={`w-9 h-9 rounded-full bg-gradient-to-br ${reel.avatarBg} border-2 border-white/80 flex items-center justify-center text-xs font-extrabold text-white shadow-md shrink-0`}
          >
            {reel.initials}
          </div>

          <div className="min-w-0">
            <p className="text-xs sm:text-[13px] font-extrabold leading-none truncate drop-shadow">
              {reel.creator}
            </p>
            <p className="text-[10px] text-slate-200 font-medium mt-0.5 truncate">
              {reel.creatorName}
            </p>
          </div>

          <button
            onClick={() => toggleFollowCreator(reel.creator)}
            className={`ml-1 shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold transition tap-scale ${
              isFollowing
                ? 'bg-white/20 backdrop-blur-md text-white border border-white/40'
                : 'bg-brand text-white hover:bg-brand-light shadow-glow-purple'
            }`}
          >
            {isFollowing ? (
              <>
                <Check className="w-3 h-3 stroke-[3px]" />
                {rp.following}
              </>
            ) : (
              <>
                <Plus className="w-3 h-3 stroke-[3px]" />
                {rp.follow}
              </>
            )}
          </button>
        </div>

        <p className="text-xs sm:text-[13px] font-medium leading-snug text-white/95 line-clamp-2 drop-shadow">
          {language === 'hi' ? reel.captionHi : reel.caption}
        </p>

        <div className="mt-2 flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white">
            #{rp.categories[reel.category] || reel.category}
          </span>
          {reel.isSponsored && !isXpClaimed && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-gold-light">
              <Coins className="w-3 h-3" />
              {rp.watchingForXp} +{reel.xpReward || 5} XP ({Math.round(progress)}%)
            </span>
          )}
        </div>
      </div>

      {/* BOTTOM WATCH-PROGRESS BAR */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-white/20 z-20">
        <div
          className={`h-full transition-all duration-100 ease-linear ${
            reel.isSponsored
              ? 'bg-gradient-to-r from-gold-light via-amber-400 to-emerald-400'
              : 'bg-gradient-to-r from-brand-light to-gold'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
