import React, { useState } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CommentsModal() {
  const {
    t,
    activeCommentReelId,
    setActiveCommentReelId,
    reelCommentsMap,
    addReelComment,
  } = useApp();
  const [input, setInput] = useState('');

  if (!activeCommentReelId) return null;

  const rp = t.reelsPage;
  const comments = reelCommentsMap[activeCommentReelId] || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addReelComment(activeCommentReelId, input);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/65 backdrop-blur-[2px]">
      <div className="fixed inset-0" onClick={() => setActiveCommentReelId(null)} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-slide-up sm:animate-fade-in flex flex-col max-h-[75vh]">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mt-3 sm:hidden" />

        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-brand" />
            <h3 className="text-sm font-extrabold text-navy">
              {rp.commentsTitle} ({comments.length})
            </h3>
          </div>
          <button
            onClick={() => setActiveCommentReelId(null)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3.5">
          {comments.length === 0 ? (
            <p className="text-center text-xs text-slate-400 py-8 font-medium">{rp.noComments}</p>
          ) : (
            comments.map((cm) => (
              <div key={cm.id} className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand/80 to-indigo-600 text-white font-extrabold text-[11px] flex items-center justify-center shrink-0">
                  {cm.user.replace('@', '').slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0 bg-slate-50 rounded-2xl px-3.5 py-2 border border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-extrabold text-navy truncate">
                      {cm.user}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium shrink-0">
                      {cm.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 mt-0.5 leading-snug">{cm.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Add Comment Form */}
        <form
          onSubmit={handleSubmit}
          className="px-4 py-3 border-t border-slate-100 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={rp.commentPlaceholder}
            className="flex-1 rounded-full bg-slate-100 px-4 py-2 text-xs text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-extrabold transition tap-scale ${
              input.trim()
                ? 'bg-brand text-white hover:bg-brand-dark shadow-sm'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            {rp.send}
          </button>
        </form>
      </div>
    </div>
  );
}
