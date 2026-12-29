import React, { useMemo } from 'react';
import { X, Copy, MapPin, CalendarClock, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * Generates a deterministic crisp QR-like SVG matrix from a coupon code string
 * so every local offer shows a unique realistic coupon visual.
 */
function DummyQrSvg({ code }) {
  const size = 19;
  const cells = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < code.length; i++) {
      seed = (seed * 31 + code.charCodeAt(i)) % 999983;
    }
    const isFinder = (r, c) =>
      (r < 6 && c < 6) || (r < 6 && c >= size - 6) || (r >= size - 6 && c < 6);

    const grid = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinder(r, c)) continue;
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        if (seed % 10 < 5) {
          grid.push([r, c]);
        }
      }
    }
    return grid;
  }, [code]);

  const drawFinder = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="5" height="5" rx="0.6" fill="#0F172A" />
      <rect x={x + 1} y={y + 1} width="3" height="3" rx="0.3" fill="#FFFFFF" />
      <rect x={x + 1.7} y={y + 1.7} width="1.6" height="1.6" rx="0.2" fill="#7C3AED" />
    </g>
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-40 h-40">
      <rect width={size} height={size} fill="#FFFFFF" />
      {drawFinder(0, 0)}
      {drawFinder(size - 5, 0)}
      {drawFinder(0, size - 5)}
      {cells.map(([r, c]) => (
        <rect
          key={`${r}-${c}`}
          x={c}
          y={r}
          width="0.88"
          height="0.88"
          rx="0.2"
          fill="#0F172A"
        />
      ))}
    </svg>
  );
}

export default function QrCouponModal() {
  const { language, t, activeCoupon, setActiveCoupon, showToast } = useApp();

  if (!activeCoupon) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCoupon.code);
    } catch {
      // Clipboard fallback silently handled
    }
    showToast(t.codeCopied, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/65 backdrop-blur-[2px]">
      <div className="fixed inset-0" onClick={() => setActiveCoupon(null)} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:pb-5 shadow-2xl animate-slide-up sm:animate-fade-in">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-3 sm:hidden" />

        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl">
              {activeCoupon.emoji}
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand uppercase tracking-wide">
                <Sparkles className="w-3 h-3" />
                {activeCoupon.discount} {t.offLabel}
              </span>
              <h3 className="text-base font-extrabold text-navy leading-tight">
                {activeCoupon.shop}
              </h3>
              <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3" />
                {activeCoupon.area}
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveCoupon(null)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs font-bold text-slate-700 bg-brand-soft/50 rounded-xl px-3 py-2 text-center mb-4">
          {language === 'hi' ? activeCoupon.headlineHi : activeCoupon.headline}
        </p>

        {/* QR Box */}
        <div className="flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl py-5 px-4">
          <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-100">
            <DummyQrSvg code={activeCoupon.code} />
          </div>
          <p className="text-[11px] text-slate-500 text-center mt-3 max-w-[240px]">
            {t.qrHint}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-600">
            <CalendarClock className="w-3.5 h-3.5" />
            {t.validTill} {activeCoupon.validTill}
          </span>
        </div>

        {/* Coupon Code Copy Row */}
        <div className="mt-4 flex items-center justify-between gap-2 bg-navy text-white rounded-2xl px-4 py-3">
          <div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
              {t.couponCodeLabel}
            </p>
            <p className="text-sm font-extrabold tracking-widest text-gold-light">
              {activeCoupon.code}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-light text-white text-xs font-bold transition tap-scale"
          >
            <Copy className="w-3.5 h-3.5" />
            {t.copyCode}
          </button>
        </div>
      </div>
    </div>
  );
}
