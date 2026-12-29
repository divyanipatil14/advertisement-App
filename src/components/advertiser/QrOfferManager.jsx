import React, { useMemo } from 'react';
import { QrCode, Download, ScanLine, CheckCircle2, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SHOP_QR_OFFER } from '../../data/advertiserData';

function MiniQrSvg({ code }) {
  const size = 15;
  const cells = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < code.length; i++) {
      seed = (seed * 31 + code.charCodeAt(i)) % 999983;
    }
    const isFinder = (r, c) =>
      (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);

    const grid = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinder(r, c)) continue;
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        if (seed % 10 < 5) grid.push([r, c]);
      }
    }
    return grid;
  }, [code]);

  const finder = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="4" height="4" rx="0.4" fill="#0F172A" />
      <rect x={x + 0.8} y={y + 0.8} width="2.4" height="2.4" rx="0.2" fill="#FFFFFF" />
      <rect x={x + 1.4} y={y + 1.4} width="1.2" height="1.2" rx="0.15" fill="#7C3AED" />
    </g>
  );

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-28 h-28">
      <rect width={size} height={size} fill="#FFFFFF" />
      {finder(0, 0)}
      {finder(size - 4, 0)}
      {finder(0, size - 4)}
      {cells.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="0.86" height="0.86" rx="0.18" fill="#0F172A" />
      ))}
    </svg>
  );
}

export default function QrOfferManager() {
  const { language, t, showToast } = useApp();
  const qm = t.advertiserPage.qrManager;

  const handleDownload = () => {
    const content = [
      'AdMitra Campaign Report & Invoice (Demo)',
      '----------------------------------------',
      `Merchant: ${SHOP_QR_OFFER.shopName} (${SHOP_QR_OFFER.area})`,
      `Coupon Code: ${SHOP_QR_OFFER.code}`,
      `Total QR Scans: ${SHOP_QR_OFFER.totalScans}`,
      `Total Redeemed: ${SHOP_QR_OFFER.totalRedeemed}`,
      `Offer: ${SHOP_QR_OFFER.offer}`,
      `Valid Till: ${SHOP_QR_OFFER.validTill}`,
    ].join('\n');

    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `AdMitra-Report-${SHOP_QR_OFFER.code}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback toast only
    }
    showToast(qm.downloadToast, 'success');
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5 flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-extrabold text-navy leading-tight truncate">
              {qm.title}
            </h3>
            <p className="text-[11px] text-slate-500 font-medium mt-0.5 truncate">
              {qm.subtitle}
            </p>
          </div>
        </div>

        {/* Shopkeeper Coupon Box */}
        <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-200 p-3.5 flex flex-col items-center text-center">
          <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-100 mb-2.5">
            <MiniQrSvg code={SHOP_QR_OFFER.code} />
          </div>

          <p className="text-sm font-extrabold text-navy leading-tight">
            {SHOP_QR_OFFER.shopName}
          </p>
          <p className="text-[11px] text-slate-500 inline-flex items-center gap-0.5 mt-0.5">
            <MapPin className="w-3 h-3 text-brand" />
            {SHOP_QR_OFFER.area}
          </p>
          <p className="text-[11px] font-bold text-slate-700 mt-1.5">
            {language === 'hi' ? SHOP_QR_OFFER.offerHi : SHOP_QR_OFFER.offer}
          </p>

          <span className="mt-2 px-3 py-1 rounded-full bg-navy text-gold-light text-[11px] font-extrabold tracking-widest">
            {SHOP_QR_OFFER.code}
          </span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-2.5 mt-3.5">
          <div className="rounded-2xl bg-brand-soft/45 border border-violet-100 px-3 py-2.5 text-center">
            <p className="text-base font-extrabold text-brand flex items-center justify-center gap-1 leading-none">
              <ScanLine className="w-4 h-4" />
              {SHOP_QR_OFFER.totalScans}
            </p>
            <p className="text-[10.5px] font-semibold text-slate-600 mt-1">{qm.scansLabel}</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 px-3 py-2.5 text-center">
            <p className="text-base font-extrabold text-emerald-700 flex items-center justify-center gap-1 leading-none">
              <CheckCircle2 className="w-4 h-4" />
              {SHOP_QR_OFFER.totalRedeemed}
            </p>
            <p className="text-[10.5px] font-semibold text-emerald-700/80 mt-1">
              {qm.redeemedLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Download Report / Invoice */}
      <button
        onClick={handleDownload}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-navy hover:bg-brand text-white text-xs font-extrabold transition tap-scale shadow-sm"
      >
        <Download className="w-4 h-4 text-gold-light" />
        {qm.downloadBtn}
      </button>
    </div>
  );
}
