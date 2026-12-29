import React, { useState } from 'react';
import {
  X,
  Image as ImageIcon,
  Video,
  FileText,
  QrCode,
  HelpCircle,
  Store,
  Upload,
  Sparkles,
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  Coins,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  AD_TYPES,
  TARGET_STATES,
  AUDIENCE_CATEGORIES,
  CAMPAIGN_DURATIONS,
  SAMPLE_CREATIVES,
} from '../../data/advertiserData';

const AD_ICON_MAP = {
  Image: ImageIcon,
  Video,
  FileText,
  QrCode,
  HelpCircle,
  Store,
};

export default function CreateCampaignModal() {
  const { language, t, showCreateCampaignModal, setShowCreateCampaignModal, addCampaign } =
    useApp();
  const wz = t.advertiserPage.wizard;

  const [adType, setAdType] = useState(AD_TYPES[3]); // Default: Local Shop Offer (QR)
  const [creativeUrl, setCreativeUrl] = useState(SAMPLE_CREATIVES[0].image);
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [ctaText, setCtaText] = useState('Get QR Coupon');
  const [stateObj, setStateObj] = useState(TARGET_STATES[0]);
  const [city, setCity] = useState(TARGET_STATES[0].cities[0]); // Indore
  const [audience, setAudience] = useState('students');
  const [budget, setBudget] = useState(5000);
  const [duration, setDuration] = useState(CAMPAIGN_DURATIONS[1]); // 7 Days

  if (!showCreateCampaignModal) return null;

  const rewardsShare = Math.round(budget * 0.5);
  const platformShare = Math.round(budget * 0.3);
  const creatorShare = budget - rewardsShare - platformShare;

  const handleStateChange = (stateId) => {
    const found = TARGET_STATES.find((s) => s.id === stateId);
    if (found) {
      setStateObj(found);
      setCity(found.cities[0]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = URL.createObjectURL(file);
      setCreativeUrl(url);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCampaign({
      headline: headline.trim() || `${adType.label} — ${city}`,
      adTypeLabel: adType.label,
      adTypeLabelHi: adType.labelHi,
      city,
      budget: Number(budget),
      duration: duration.label,
      creativeUrl,
    });
    setHeadline('');
    setDescription('');
  };

  const previewHeadline =
    headline.trim() ||
    (language === 'hi' ? '56 दुकान पर 20% की तुरंत छूट!' : 'Flat 20% OFF at 56 Dukan Café!');
  const previewDesc =
    description.trim() ||
    (language === 'hi'
      ? 'काउंटर पर QR कूपन दिखाएं और तुरंत कैशबैक पाएं।'
      : 'Show this QR coupon at checkout & grab instant savings near you.');

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/75 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setShowCreateCampaignModal(false)} />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-4xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-slide-up sm:animate-fade-in"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-navy via-indigo-950 to-brand text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase tracking-wide">
              <Sparkles className="w-3 h-3" />
              {t.advertiserPage.badge}
            </span>
            <h3 className="text-lg font-extrabold leading-tight mt-1">{wz.title}</h3>
            <p className="text-[11px] text-slate-300 mt-0.5 hidden sm:block">{wz.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateCampaignModal(false)}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content: 2-Column on Desktop (Form + Live Phone Preview) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Campaign Builder Form */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Ad Type Selector */}
            <div>
              <p className="text-xs font-extrabold text-navy mb-2">{wz.adTypeLabel}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {AD_TYPES.map((type) => {
                  const Icon = AD_ICON_MAP[type.icon] || ImageIcon;
                  const isActive = type.id === adType.id;
                  return (
                    <button
                      type="button"
                      key={type.id}
                      onClick={() => setAdType(type)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left text-[11px] font-bold transition tap-scale ${
                        isActive
                          ? 'bg-brand-soft border-brand text-brand shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-brand/40'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">
                        {language === 'hi' ? type.labelHi : type.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Creative Upload & Copy */}
            <div className="space-y-3">
              <p className="text-xs font-extrabold text-navy">{wz.creativeLabel}</p>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {SAMPLE_CREATIVES.map((sc) => (
                  <button
                    type="button"
                    key={sc.id}
                    onClick={() => setCreativeUrl(sc.image)}
                    className={`relative w-14 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition tap-scale ${
                      creativeUrl === sc.image ? 'border-brand ring-2 ring-brand/30' : 'border-transparent opacity-75'
                    }`}
                  >
                    <img src={sc.image} alt={sc.label} className="w-full h-full object-cover" />
                  </button>
                ))}

                <label className="cursor-pointer w-24 h-16 rounded-xl border-2 border-dashed border-slate-300 hover:border-brand bg-slate-50 flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-slate-600 shrink-0 transition">
                  <Upload className="w-4 h-4 text-brand" />
                  <span>{wz.uploadBtn}</span>
                  <input type="file" accept="image/*,video/*" className="hidden" onChange={handleFileUpload} />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {wz.headlineLabel}
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder={wz.headlinePlaceholder}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {wz.descLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={wz.descPlaceholder}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand resize-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {wz.ctaLabel}
                  </label>
                  <input
                    type="text"
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
                  />
                </div>
              </div>
            </div>

            {/* 3. Targeting */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold text-navy">{wz.targetingLabel}</p>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {wz.stateLabel}
                  </label>
                  <select
                    value={stateObj.id}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
                  >
                    {TARGET_STATES.map((st) => (
                      <option key={st.id} value={st.id}>
                        {language === 'hi' ? st.nameHi : st.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    {wz.cityLabel}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
                  >
                    {stateObj.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                  {wz.audienceLabel}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {AUDIENCE_CATEGORIES.map((aud) => {
                    const isActive = aud.id === audience;
                    return (
                      <button
                        type="button"
                        key={aud.id}
                        onClick={() => setAudience(aud.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold border transition tap-scale ${
                          isActive
                            ? 'bg-navy text-white border-navy'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand'
                        }`}
                      >
                        <Users className="w-3 h-3" />
                        {language === 'hi' ? aud.labelHi : aud.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Budget Slider & Transparent Split Preview */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-extrabold text-navy">{wz.budgetLabel}</p>
                <span className="px-2.5 py-0.5 rounded-full bg-brand text-white text-xs font-extrabold tabular-nums">
                  ₹{Number(budget).toLocaleString('en-IN')}
                </span>
              </div>

              <input
                type="range"
                min={1000}
                max={50000}
                step={500}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-brand cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>₹1,000</span>
                <span>₹25,000</span>
                <span>₹50,000</span>
              </div>

              {/* Transparent Split Bar */}
              <div>
                <p className="text-[11px] font-bold text-slate-600 mb-1.5">{wz.splitTitle}</p>
                <div className="w-full h-2.5 rounded-full overflow-hidden flex">
                  <div className="bg-emerald-500 h-full" style={{ width: '50%' }} />
                  <div className="bg-brand h-full" style={{ width: '30%' }} />
                  <div className="bg-gold h-full" style={{ width: '20%' }} />
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] font-bold">
                  <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
                    <span className="block text-emerald-600">₹{rewardsShare.toLocaleString('en-IN')}</span>
                    <span className="text-slate-500 leading-tight block">{wz.splitRewards}</span>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
                    <span className="block text-brand">₹{platformShare.toLocaleString('en-IN')}</span>
                    <span className="text-slate-500 leading-tight block">{wz.splitPlatform}</span>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
                    <span className="block text-amber-600">₹{creatorShare.toLocaleString('en-IN')}</span>
                    <span className="text-slate-500 leading-tight block">{wz.splitCreators}</span>
                  </div>
                </div>
              </div>

              {/* Duration Picker */}
              <div>
                <p className="text-[11px] font-bold text-slate-600 mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand" />
                  {wz.durationLabel}
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {CAMPAIGN_DURATIONS.map((d) => (
                    <button
                      type="button"
                      key={d.id}
                      onClick={() => setDuration(d)}
                      className={`py-1.5 rounded-xl text-[11px] font-bold border transition tap-scale ${
                        duration.id === d.id
                          ? 'bg-navy text-white border-navy'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-brand'
                      }`}
                    >
                      {language === 'hi' ? d.labelHi : d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Phone-Card Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <p className="text-xs font-extrabold text-navy mb-3 self-start lg:self-center">
              {wz.previewTitle}
            </p>

            <div className="w-full max-w-[270px] rounded-[34px] bg-navy p-2.5 shadow-2xl border-4 border-slate-800 sticky top-2">
              <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-2" />
              <div className="rounded-[24px] overflow-hidden bg-surface">
                <div className="relative h-44 bg-navy">
                  <img src={creativeUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[9.5px] font-extrabold shadow">
                    <Coins className="w-2.5 h-2.5" />
                    {wz.sponsoredTag} • +5 XP
                  </span>
                  <span className="absolute bottom-2 left-2.5 text-[10px] font-bold text-white inline-flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-gold-light" />
                    {city}
                  </span>
                </div>

                <div className="p-3.5 bg-white">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[9.5px] font-extrabold mb-1.5">
                    {language === 'hi' ? adType.labelHi : adType.label}
                  </span>
                  <h4 className="text-sm font-extrabold text-navy leading-snug line-clamp-2">
                    {previewHeadline}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-snug">
                    {previewDesc}
                  </p>
                  <button
                    type="button"
                    className="mt-3 w-full py-2 rounded-xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs font-extrabold shadow-sm"
                  >
                    {ctaText || 'Learn More'}
                  </button>
                </div>
              </div>
              <div className="w-16 h-1 bg-slate-700 rounded-full mx-auto mt-2.5" />
            </div>
          </div>
        </div>

        {/* Sticky Footer Submit */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>
              {city} • ₹{Number(budget).toLocaleString('en-IN')} • {language === 'hi' ? duration.labelHi : duration.label}
            </span>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs sm:text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
          >
            <Sparkles className="w-4 h-4 text-gold-light" />
            {wz.submitBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
