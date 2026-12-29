import React, { useState } from 'react';
import { X, Upload, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UPLOAD_PRESETS } from '../../data/reelsData';

const UPLOAD_CATEGORIES = [
  { id: 'comedy', key: 'comedy' },
  { id: 'education', key: 'education' },
  { id: 'sports', key: 'sports' },
  { id: 'gaming', key: 'gaming' },
  { id: 'talent', key: 'talent' },
  { id: 'local', key: 'local' },
];

export default function UploadReelModal() {
  const {
    language,
    t,
    showUploadReelModal,
    setShowUploadReelModal,
    addUploadedReel,
  } = useApp();

  const rp = t.reelsPage;
  const [selectedPreset, setSelectedPreset] = useState(UPLOAD_PRESETS[0]);
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('local');

  if (!showUploadReelModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalCaption =
      caption.trim() ||
      (language === 'hi'
        ? 'मेरी नई AdMitra रील! कैसा लगा? 🔥'
        : 'My new reel on AdMitra! What do you think? 🔥');

    addUploadedReel({
      caption: finalCaption,
      category,
      image: selectedPreset.image,
    });
    setCaption('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/70 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setShowUploadReelModal(false)} />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:pb-5 shadow-2xl animate-slide-up sm:animate-fade-in max-h-[90vh] overflow-y-auto"
      >
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3 sm:hidden" />

        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark text-[10px] font-extrabold mb-1">
              <Sparkles className="w-3 h-3" />
              +15 XP Creator Bonus
            </span>
            <h3 className="text-lg font-extrabold text-navy leading-tight">
              {rp.uploadReelTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{rp.uploadReelSub}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowUploadReelModal(false)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dummy Video Preview Selector */}
        <label className="block text-xs font-extrabold text-navy mb-2">
          {rp.selectPreview}
        </label>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {UPLOAD_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPreset.id;
            return (
              <button
                type="button"
                key={preset.id}
                onClick={() => setSelectedPreset(preset)}
                className={`relative aspect-[9/12] rounded-2xl overflow-hidden border-2 transition tap-scale ${
                  isSelected ? 'border-brand ring-2 ring-brand/30' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={preset.image}
                  alt={preset.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-1.5">
                  <span className="text-[10px] font-bold text-white block truncate">
                    {language === 'hi' ? preset.labelHi : preset.label}
                  </span>
                </div>
                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-brand text-white flex items-center justify-center shadow">
                    <Check className="w-3 h-3 stroke-[3px]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Caption */}
        <label className="block text-xs font-extrabold text-navy mb-1.5">
          {rp.captionLabel}
        </label>
        <textarea
          rows={2}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={rp.captionPlaceholder}
          className="w-full rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand mb-4 resize-none"
        />

        {/* Category Picker */}
        <label className="block text-xs font-extrabold text-navy mb-2">
          {rp.categoryLabel}
        </label>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {UPLOAD_CATEGORIES.map(({ id, key }) => {
            const isActive = category === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => setCategory(id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition tap-scale ${
                  isActive
                    ? 'bg-navy text-white border-navy'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand'
                }`}
              >
                {rp.categories[key]}
              </button>
            );
          })}
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
        >
          <Upload className="w-4 h-4" />
          {rp.postReel}
        </button>
      </form>
    </div>
  );
}
