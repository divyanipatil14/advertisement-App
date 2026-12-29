import React, { useMemo, useState } from 'react';
import {
  Image as ImageIcon,
  Send,
  X,
  Heart,
  MessageCircle,
  Share2,
  MoreVertical,
  Flag,
  Ban,
  MapPin,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { POST_TAGS, POST_PHOTO_PRESETS } from '../../data/communityData';
import CommunityGroups from './CommunityGroups';

export default function CommunityFeed({ selectedGroup, onSelectGroup }) {
  const {
    language,
    t,
    userProfile,
    communityPosts,
    addCommunityPost,
    likedPostIds,
    toggleLikePost,
    blockedHandles,
    blockUser,
    postCommentsMap,
    setActiveCommentPostId,
    showToast,
  } = useApp();

  const pp = t.profilePage;
  const [text, setText] = useState('');
  const [selectedTag, setSelectedTag] = useState(POST_TAGS[0]);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const visiblePosts = useMemo(() => {
    return communityPosts.filter((p) => {
      if (blockedHandles.includes(p.handle)) return false;
      if (selectedGroup === 'all') return true;
      return p.group === selectedGroup;
    });
  }, [communityPosts, blockedHandles, selectedGroup]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addCommunityPost({
      text,
      tag: selectedTag.id,
      group: selectedTag.group,
      image: selectedPhoto,
    });
    setText('');
    setSelectedPhoto(null);
    setShowPhotoPicker(false);
  };

  const handleShare = async (postId) => {
    try {
      await navigator.clipboard.writeText(`https://admitra.app/community/${postId}`);
    } catch {
      // ignore fallback
    }
    showToast(pp.shareToast, 'success');
  };

  return (
    <div className="space-y-4">
      {/* Mobile-only Horizontal Group Chips */}
      <div className="lg:hidden">
        <CommunityGroups selected={selectedGroup} onSelect={onSelectGroup} layout="horizontal" />
      </div>

      {/* Create Post Box */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-light to-gold text-navy font-extrabold text-xs flex items-center justify-center shrink-0">
            {userProfile.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <textarea
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={pp.composerPlaceholder}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand resize-none"
          />
        </div>

        {/* Attached Photo Preview */}
        {selectedPhoto && (
          <div className="relative mt-3 w-36 h-24 rounded-2xl overflow-hidden border border-slate-200">
            <img src={selectedPhoto} alt="Attached" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-navy/80 text-white flex items-center justify-center hover:bg-rose-600 transition"
              aria-label={pp.removePhoto}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Optional Dummy Photo Picker */}
        {showPhotoPicker && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 animate-fade-in">
            {POST_PHOTO_PRESETS.map((preset) => (
              <button
                type="button"
                key={preset.id}
                onClick={() => {
                  setSelectedPhoto(preset.image);
                  setShowPhotoPicker(false);
                }}
                className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-transparent hover:border-brand shrink-0 transition tap-scale"
              >
                <img src={preset.image} alt={preset.label} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Composer Bottom Bar: Tags + Photo Toggle + Post */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => setShowPhotoPicker((prev) => !prev)}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-brand-soft/70 text-brand text-[11px] font-bold hover:bg-brand-soft transition tap-scale"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              {pp.attachPhoto}
            </button>

            {POST_TAGS.map((tag) => {
              const isActive = tag.id === selectedTag.id;
              return (
                <button
                  type="button"
                  key={tag.id}
                  onClick={() => setSelectedTag(tag)}
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[10.5px] font-bold border transition tap-scale ${
                    isActive
                      ? 'bg-navy text-white border-navy'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand'
                  }`}
                >
                  #{tag.label}
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={!text.trim()}
            className={`ml-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold transition tap-scale ${
              text.trim()
                ? 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-sm hover:brightness-105'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            {pp.postBtn}
          </button>
        </div>
      </form>

      {/* Posts Feed */}
      {visiblePosts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 py-12 px-4 text-center text-xs font-semibold text-slate-400">
          {pp.emptyFeed}
        </div>
      ) : (
        <div className="space-y-3.5">
          {visiblePosts.map((post) => {
            const isLiked = likedPostIds.includes(post.id);
            const likeCount = post.likes + (isLiked ? 1 : 0);
            const commentCount = (postCommentsMap[post.id] || []).length;

            return (
              <article
                key={post.id}
                className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 transition hover:shadow-md"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${post.avatarBg} text-white font-extrabold text-xs flex items-center justify-center shrink-0`}
                    >
                      {post.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-sm font-extrabold text-navy truncate">{post.author}</h4>
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-brand-soft/70 text-brand text-[10px] font-bold">
                          <MapPin className="w-2.5 h-2.5" />
                          {post.tag}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-slate-500">
                        {post.handle} • {post.time}
                      </p>
                    </div>
                  </div>

                  {/* 3-Dot Report / Block Menu */}
                  <div className="relative shrink-0">
                    <button
                      onClick={() => setOpenMenuId((prev) => (prev === post.id ? null : post.id))}
                      className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-navy flex items-center justify-center transition"
                      aria-label="More options"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {openMenuId === post.id && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
                        <div className="absolute right-0 mt-1 w-40 rounded-2xl bg-white border border-slate-100 shadow-2xl overflow-hidden z-30 animate-fade-in">
                          <button
                            onClick={() => {
                              setOpenMenuId(null);
                              showToast(pp.reportedToast, 'info');
                            }}
                            className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-amber-700 hover:bg-amber-50 flex items-center gap-2 transition"
                          >
                            <Flag className="w-3.5 h-3.5" />
                            {pp.report}
                          </button>
                          {!post.isMine && (
                            <button
                              onClick={() => {
                                setOpenMenuId(null);
                                blockUser(post.handle);
                              }}
                              className="w-full px-3.5 py-2.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 border-t border-slate-100 flex items-center gap-2 transition"
                            >
                              <Ban className="w-3.5 h-3.5" />
                              {pp.blockUser}
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Body */}
                <p className="text-xs sm:text-[13.5px] text-slate-700 mt-3 leading-relaxed">
                  {language === 'hi' ? post.textHi : post.text}
                </p>

                {post.image && (
                  <div className="mt-3 rounded-2xl overflow-hidden border border-slate-100 max-h-72 bg-navy">
                    <img
                      src={post.image}
                      alt={post.tag}
                      className="w-full h-full max-h-72 object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Actions Row */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => toggleLikePost(post.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition tap-scale ${
                      isLiked ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    {likeCount}
                  </button>

                  <button
                    onClick={() => setActiveCommentPostId(post.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100 transition tap-scale"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {commentCount} {pp.comment}
                  </button>

                  <button
                    onClick={() => handleShare(post.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100 transition tap-scale"
                  >
                    <Share2 className="w-4 h-4" />
                    {pp.share}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
