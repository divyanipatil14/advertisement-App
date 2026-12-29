import React from 'react';
import { Clapperboard, Heart, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MyPostsGrid() {
  const { language, t, communityPosts, reelsList, userProfile, setShowUploadReelModal } = useApp();
  const pp = t.profilePage;

  const myPosts = communityPosts.filter((p) => p.isMine);
  const myReels = reelsList.filter(
    (r) => r.creator === '@aarav_indore' || r.creator === userProfile.handle
  );

  const combined = [
    ...myReels.map((r) => ({
      id: r.id,
      type: 'reel',
      image: r.image,
      label: language === 'hi' ? r.captionHi : r.caption,
      likes: r.likes,
    })),
    ...myPosts.map((p) => ({
      id: p.id,
      type: 'post',
      image: p.image,
      label: language === 'hi' ? p.textHi : p.text,
      likes: p.likes,
    })),
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold text-navy">
          {pp.tabs.posts} ({combined.length})
        </h3>
        <button
          onClick={() => setShowUploadReelModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand text-white text-xs font-extrabold hover:bg-brand-dark transition tap-scale shadow-sm"
        >
          <Upload className="w-3.5 h-3.5" />
          {pp.uploadNewReel}
        </button>
      </div>

      {combined.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 py-14 text-center text-xs font-semibold text-slate-400">
          {pp.myPostsEmpty}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {combined.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-navy shadow-card border border-slate-200/70"
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-navy via-indigo-950 to-brand p-3.5 flex items-center justify-center text-center">
                  <p className="text-xs font-bold text-white line-clamp-4">{item.label}</p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/25" />

              {item.type === 'reel' && (
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/55 text-white flex items-center justify-center">
                  <Clapperboard className="w-3.5 h-3.5" />
                </span>
              )}

              <div className="absolute bottom-2 inset-x-2 text-white">
                <p className="text-[11px] font-bold line-clamp-2 leading-tight">{item.label}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-slate-200">
                  <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                  {item.likes}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
