import React, { useState } from 'react';
import { X, Megaphone, Sparkles, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function SponsorBattleModal() {
  const {
    language,
    t,
    selectedCity,
    showSponsorBattleModal,
    setShowSponsorBattleModal,
    submitBattleSponsorship,
  } = useApp();

  const sm = t.opinionBattle.modal;
  const [brandName, setBrandName] = useState('');
  const [topic, setTopic] = useState('');
  const [city, setCity] = useState(selectedCity?.short || 'Indore');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');

  if (!showSponsorBattleModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!brandName.trim() || !topic.trim() || !contact.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया ब्रांड नाम, सवाल और संपर्क जानकारी भरें।'
          : 'Please enter brand name, battle question, and contact info.'
      );
      return;
    }
    submitBattleSponsorship({
      brandName: brandName.trim(),
      topic: topic.trim(),
      city: city.trim() || 'Indore',
      contact: contact.trim(),
    });
    setBrandName('');
    setTopic('');
    setContact('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={sm.title}
    >
      <div className="fixed inset-0" onClick={() => setShowSponsorBattleModal(false)} />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-slide-up sm:animate-fade-in"
      >
        <div className="bg-gradient-to-r from-navy via-indigo-950 to-brand text-white px-5 py-4 flex items-start justify-between gap-2 shrink-0">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase mb-1">
              <Sparkles className="w-3 h-3" />
              Front-Page Feature
            </span>
            <h3 className="text-lg font-extrabold leading-tight">{sm.title}</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">{sm.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowSponsorBattleModal(false)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5 overflow-y-auto">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {sm.brandLabel} *
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => {
                setBrandName(e.target.value);
                setError('');
              }}
              placeholder={sm.brandPlaceholder}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              {sm.topicLabel} *
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setError('');
              }}
              placeholder={sm.topicPlaceholder}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-brand" />
                {sm.cityLabel}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                {sm.contactLabel} *
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  setError('');
                }}
                placeholder={sm.contactPlaceholder}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          </div>

          {error && <p className="text-[11px] font-bold text-rose-600">{error}</p>}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs sm:text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
          >
            <Megaphone className="w-4 h-4 text-gold-light" />
            {sm.submitBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
