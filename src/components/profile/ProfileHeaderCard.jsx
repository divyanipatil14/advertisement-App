import React from 'react';
import {
  MapPin,
  ShieldCheck,
  Edit3,
  Share2,
  Briefcase,
  Coins,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ProfileHeaderCard() {
  const {
    t,
    userProfile,
    xp,
    followedCreators,
    communityPosts,
    reelsList,
    setShowEditProfileModal,
    setActiveTab,
    showToast,
  } = useApp();
  const pp = t.profilePage;

  const initials = userProfile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const myPostsCount =
    communityPosts.filter((p) => p.isMine).length +
    reelsList.filter((r) => r.creator === '@aarav_indore' || r.creator === userProfile.handle).length;
  const followingCount = userProfile.followingBase + followedCreators.length;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(`https://admitra.app/${userProfile.handle.replace('@', '')}`);
    } catch {
      // Clipboard fallback ignored
    }
    showToast(pp.shareToast, 'success');
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
      {/* Banner Backdrop */}
      <div className="h-20 bg-gradient-to-br from-navy via-indigo-950 to-brand relative overflow-hidden">
        <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gold/25 blur-xl" />
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-300/40 text-emerald-200 text-[10px] font-extrabold">
          <ShieldCheck className="w-3.5 h-3.5" />
          {pp.trustScore}: {userProfile.trustScore}/100 {pp.verified}
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-5">
        {/* Avatar */}
        <div className="relative z-10 -mt-10 flex items-end justify-between gap-2 mb-3">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-light via-brand to-gold p-1 shadow-lg">
            <div className="w-full h-full rounded-[20px] bg-navy text-white flex items-center justify-center font-extrabold text-2xl">
              {initials}
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-navy text-[11px] font-bold mb-1">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            {userProfile.city}
          </span>
        </div>

        {/* Name, Handle & Bio */}
        <h2 className="text-lg font-extrabold text-navy leading-tight">{userProfile.name}</h2>
        <p className="text-xs font-bold text-brand mt-0.5">{userProfile.handle}</p>
        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{userProfile.bio}</p>

        {/* Stats Row */}
        <div className="mt-4 grid grid-cols-4 gap-2 rounded-2xl bg-slate-50 border border-slate-100 p-2.5 text-center">
          <div>
            <p className="text-sm font-extrabold text-navy leading-none tabular-nums">
              {(userProfile.followers / 1000).toFixed(1)}K
            </p>
            <p className="text-[10px] font-semibold text-slate-500 mt-1">{pp.followers}</p>
          </div>
          <div>
            <p className="text-sm font-extrabold text-navy leading-none tabular-nums">
              {followingCount}
            </p>
            <p className="text-[10px] font-semibold text-slate-500 mt-1">{pp.following}</p>
          </div>
          <div>
            <p className="text-sm font-extrabold text-navy leading-none tabular-nums">
              {myPostsCount}
            </p>
            <p className="text-[10px] font-semibold text-slate-500 mt-1">{pp.posts}</p>
          </div>
          <div>
            <p className="text-sm font-extrabold text-amber-600 leading-none inline-flex items-center gap-0.5 tabular-nums">
              <Coins className="w-3 h-3" />
              {xp.toLocaleString('en-IN')}
            </p>
            <p className="text-[10px] font-semibold text-slate-500 mt-1">{pp.totalXp}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => setShowEditProfileModal(true)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-navy hover:bg-brand text-white text-xs font-extrabold transition tap-scale"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {pp.editProfile}
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy text-xs font-extrabold transition tap-scale"
          >
            <Share2 className="w-3.5 h-3.5" />
            {pp.shareProfile}
          </button>
        </div>

        <button
          onClick={() => {
            setActiveTab('advertiser');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gold-soft/80 hover:bg-gold border border-amber-200 text-navy text-xs font-extrabold transition tap-scale"
        >
          <Briefcase className="w-3.5 h-3.5 text-amber-700" />
          <span>{pp.advertiserBtn}</span>
        </button>
      </div>
    </div>
  );
}
