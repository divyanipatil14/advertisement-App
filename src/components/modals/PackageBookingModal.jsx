import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TARGET_STATES } from '../../data/advertiserData';

export default function PackageBookingModal() {
  const {
    language,
    t,
    selectedCity,
    selectedPackageForBooking,
    setSelectedPackageForBooking,
    bookComboPackage,
  } = useApp();

  const bm = t.marketplace.bookingModal;
  const mpCities = TARGET_STATES[0].cities;
  const [city, setCity] = useState(selectedCity?.short || mpCities[0]);

  useEffect(() => {
    if (selectedPackageForBooking) {
      setCity(mpCities.includes(selectedCity?.short) ? selectedCity.short : mpCities[0]);
    }
  }, [selectedPackageForBooking, selectedCity, mpCities]);

  if (!selectedPackageForBooking) return null;
  const pkg = selectedPackageForBooking;

  const handleConfirm = (e) => {
    e.preventDefault();
    bookComboPackage({ pkg, city });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bm.title}
    >
      <div className="fixed inset-0" onClick={() => setSelectedPackageForBooking(null)} />

      <form
        onSubmit={handleConfirm}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-slide-up sm:animate-fade-in"
      >
        <div className={`bg-gradient-to-br ${pkg.accentHeader} text-white px-5 py-4 flex items-start justify-between gap-2 shrink-0`}>
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase mb-1">
              <Sparkles className="w-3 h-3" />
              {language === 'hi' ? pkg.badgeHi : pkg.badge}
            </span>
            <h3 className="text-lg font-extrabold leading-tight">{bm.title}</h3>
            <p className="text-[11px] text-slate-200 mt-0.5">{bm.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPackageForBooking(null)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
            <div>
              <p className="text-xs font-extrabold text-navy">
                {language === 'hi' ? pkg.nameHi : pkg.name}
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                {t.marketplace.estReach}: {language === 'hi' ? pkg.estReachHi : pkg.estReach}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase">{bm.estPriceLabel}</p>
              <p className="text-lg font-extrabold text-brand tabular-nums">
                ₹{pkg.price.toLocaleString('en-IN')}
                <span className="text-[11px] font-semibold text-slate-500">
                  {language === 'hi' ? pkg.periodHi : pkg.period}
                </span>
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-navy mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-brand" />
              {bm.cityLabel}
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
            >
              {mpCities.map((c) => (
                <option key={c} value={c}>
                  {c}, MP
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-xs font-extrabold text-navy mb-2">{bm.includesLabel}</p>
            <ul className="space-y-1.5 rounded-2xl bg-slate-50 border border-slate-100 p-3">
              {pkg.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{language === 'hi' ? feat.hi : feat.en}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-[11px] font-semibold text-emerald-800">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{bm.splitNote}</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSelectedPackageForBooking(null)}
            className="px-4 py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition"
          >
            {bm.cancelBtn}
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs sm:text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
          >
            {bm.confirmBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
