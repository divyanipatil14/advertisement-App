import React, { useState } from 'react';
import {
  Instagram,
  Globe,
  Youtube,
  Search,
  Users,
  Newspaper,
  Radio,
  Tv,
  FileText,
  MapPin,
  Flag,
  Monitor,
  CarFront,
  Megaphone,
  Check,
  Sparkles,
  ShieldCheck,
  Camera,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CHANNEL_GROUPS, COMBO_PACKAGES, EXECUTION_PROOFS } from '../../data/marketplaceData';

const ICON_MAP = {
  Instagram,
  Globe,
  Youtube,
  Search,
  Users,
  Newspaper,
  Radio,
  Tv,
  FileText,
  MapPin,
  Flag,
  Monitor,
  CarFront,
  Megaphone,
};

export default function AdMarketplaceSection() {
  const {
    language,
    t,
    selectedCity,
    selectedArea,
    setSelectedPackageForBooking,
    setShowCreateCampaignModal,
  } = useApp();
  const mp = t.marketplace;
  const activeMohalla =
    selectedCity?.id === 'indore' && selectedArea?.id && selectedArea.id !== 'all'
      ? language === 'hi'
        ? selectedArea.nameHi
        : selectedArea.name
      : null;

  const [selectedChannels, setSelectedChannels] = useState(['instagram', 'hoardings']);

  const toggleChannel = (channelId) => {
    setSelectedChannels((prev) =>
      prev.includes(channelId) ? prev.filter((id) => id !== channelId) : [...prev, channelId]
    );
  };

  return (
    <section className="px-4 lg:px-0 mt-5 space-y-6">
      {/* Hero Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 sm:p-6 text-white shadow-lg">
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-brand-light/30 blur-2xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase tracking-wide mb-2">
              <Layers className="w-3 h-3" />
              {mp.badge}
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold leading-tight tracking-tight">
              {mp.tagline}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
              {mp.subtitle}
            </p>
          </div>

          {selectedChannels.length > 0 && (
            <div className="shrink-0 flex flex-wrap items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2.5">
              <span className="px-2.5 py-1 rounded-xl bg-gold text-navy text-xs font-extrabold tabular-nums">
                {selectedChannels.length} {mp.selectedCount}
              </span>
              <button
                type="button"
                onClick={() => setSelectedChannels([])}
                className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition"
              >
                {mp.clearSelection}
              </button>
              <button
                type="button"
                onClick={() => setShowCreateCampaignModal(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white text-navy hover:bg-gold-soft text-xs font-extrabold transition tap-scale"
              >
                <span>{mp.createCustomBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <p className="relative z-10 text-[11px] text-slate-300 mt-3">{mp.bookSelectedHint}</p>
      </div>

      {/* Category Showcase with Selectable Channels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {CHANNEL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 flex flex-col gap-3 min-w-0"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${group.accent} text-white text-xs font-extrabold`}
              >
                {language === 'hi' ? group.labelHi : group.label}
              </span>
              <span className="text-[10.5px] font-bold text-slate-400">
                {group.channels.length} {language === 'hi' ? 'चैनल' : 'channels'}
              </span>
            </div>

            <div className="space-y-2">
              {group.channels.map((ch) => {
                const Icon = ICON_MAP[ch.icon] || Globe;
                const isSelected = selectedChannels.includes(ch.id);
                return (
                  <button
                    type="button"
                    key={ch.id}
                    onClick={() => toggleChannel(ch.id)}
                    className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl border text-left transition tap-scale ${
                      isSelected
                        ? 'bg-brand-soft/60 border-brand shadow-sm'
                        : 'bg-slate-50 border-slate-200/80 hover:border-brand/40 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition ${
                        isSelected ? 'bg-brand text-white' : 'bg-white border border-slate-200 text-navy'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-extrabold text-navy truncate">
                        {language === 'hi' ? ch.nameHi : ch.name}
                      </p>
                      <p className="text-[10.5px] text-slate-500 font-medium truncate">
                        {ch.id === 'pamphlets' && activeMohalla
                          ? `${activeMohalla} • ${language === 'hi' ? ch.reachHi : ch.reach}`
                          : language === 'hi'
                            ? ch.reachHi
                            : ch.reach}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-0.5 shrink-0">
                      <span className="text-[10.5px] font-extrabold text-navy tabular-nums">
                        {ch.estPrice}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center border transition ${
                          isSelected
                            ? 'bg-brand border-brand text-white'
                            : 'bg-white border-slate-300 text-transparent'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3px]" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Combo Packages Section */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-navy flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" />
            {mp.comboTitle}
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-0.5">{mp.comboSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {COMBO_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl bg-white border ${pkg.accentBorder} shadow-card overflow-hidden flex flex-col justify-between min-w-0`}
            >
              <div>
                <div className={`bg-gradient-to-br ${pkg.accentHeader} text-white p-4`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                        pkg.popular ? 'bg-gold text-navy' : 'bg-white/20 text-white'
                      }`}
                    >
                      {language === 'hi' ? pkg.badgeHi : pkg.badge}
                    </span>
                    <span className="text-[10.5px] font-bold text-slate-200">
                      {mp.estReach}: {language === 'hi' ? pkg.estReachHi : pkg.estReach}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold leading-tight">
                    {language === 'hi' ? pkg.nameHi : pkg.name}
                  </h4>
                  <p className="text-[11px] text-slate-200 mt-0.5">
                    {language === 'hi' ? pkg.taglineHi : pkg.tagline}
                  </p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold tabular-nums">
                      ₹{pkg.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-200 font-semibold">
                      {language === 'hi' ? pkg.periodHi : pkg.period}
                    </span>
                  </div>
                </div>

                <ul className="p-4 space-y-2.5">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-semibold leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{language === 'hi' ? feat.hi : feat.en}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => setSelectedPackageForBooking(pkg)}
                  className={`w-full py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition tap-scale ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-glow-purple hover:brightness-105'
                      : 'bg-navy hover:bg-brand text-white'
                  }`}
                >
                  {mp.selectPackage}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Proof Card: Geo-tagged Hoarding + Newspaper Cutting */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-navy flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              {mp.proofTitle}
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{mp.proofSub}</p>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-extrabold">
            <Camera className="w-3.5 h-3.5" />
            {language === 'hi' ? 'ऑनलाइन + ऑफ़लाइन प्रूफ' : 'Online + Offline Proof'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {EXECUTION_PROOFS.map((proof) => (
            <div
              key={proof.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex flex-col sm:flex-row lg:flex-row min-w-0"
            >
              <div className="relative h-36 sm:h-auto sm:w-40 shrink-0 bg-navy">
                {proof.mockKind === 'newspaper' ? (
                  <div className="w-full h-full bg-[#f8f5ec] p-2.5 flex flex-col justify-between text-navy border-r border-slate-200">
                    <div>
                      <div className="border-b-2 border-navy pb-1 flex items-center justify-between">
                        <span className="text-[8.5px] font-black tracking-widest uppercase">
                          DAINIK CITY
                        </span>
                        <span className="text-[7.5px] font-bold text-slate-500">PG 03</span>
                      </div>
                      <div className="mt-1.5 space-y-1">
                        <div className="h-1.5 w-3/4 bg-slate-300 rounded-full" />
                        <div className="h-1 w-full bg-slate-200 rounded-full" />
                      </div>
                      <div className="mt-2 rounded-lg border-2 border-brand bg-brand-soft/60 p-1.5 text-center">
                        <p className="text-[8px] font-black text-brand uppercase">20% OFF • AD</p>
                        <p className="text-[7px] font-bold text-navy mt-0.5 truncate">
                          Chappan Café QR
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-300/80">
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[7.5px] font-extrabold">
                        <ShieldCheck className="w-2.5 h-2.5" />
                        {language === 'hi' ? proof.badgeHi : proof.badge}
                      </span>
                      <span className="text-[7px] font-mono text-slate-500">3.1L</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      src={proof.image}
                      alt={proof.title}
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/30" />
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9.5px] font-extrabold shadow">
                      <ShieldCheck className="w-3 h-3" />
                      {language === 'hi' ? proof.badgeHi : proof.badge}
                    </span>
                    <span className="absolute bottom-2 left-2 right-2 text-[9.5px] font-mono text-gold-light truncate">
                      {proof.coords}
                    </span>
                  </>
                )}
              </div>

              <div className="p-3.5 flex-1 min-w-0 flex flex-col justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[10px] font-extrabold mb-1">
                    {language === 'hi' ? proof.typeHi : proof.type}
                  </span>
                  <h4 className="text-sm font-extrabold text-navy leading-snug">
                    {language === 'hi' ? proof.titleHi : proof.title}
                  </h4>
                  <p className="text-[11px] font-mono text-slate-500 mt-1">{proof.campaignRef}</p>
                  <p className="text-[10.5px] font-semibold text-slate-400 mt-0.5 truncate">
                    {language === 'hi' && proof.coordsHi ? proof.coordsHi : proof.coords}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80 text-[10.5px]">
                  <span className="font-semibold text-slate-500">{proof.capturedAt}</span>
                  <span className="font-extrabold text-emerald-700">
                    {language === 'hi' ? proof.metricHi : proof.metric}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
