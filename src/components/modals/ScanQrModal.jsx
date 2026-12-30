import React, { useState, useEffect } from 'react';
import { X, QrCode, CheckCircle2, Sparkles, Camera, Store } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SCANNABLE_SHOP_QRS } from '../../data/mockData';

export default function ScanQrModal() {
  const { language, t, showScanQrModal, setShowScanQrModal, redeemScannedQr } = useApp();
  const sq = t.scanQr;

  const [selectedShop, setSelectedShop] = useState(SCANNABLE_SHOP_QRS[0]);
  const [status, setStatus] = useState('ready'); // 'ready' | 'scanning' | 'success'

  useEffect(() => {
    if (showScanQrModal) {
      setStatus('ready');
    }
  }, [showScanQrModal]);

  if (!showScanQrModal) return null;

  const handleSimulateScan = () => {
    if (status === 'scanning') return;
    setStatus('scanning');
    setTimeout(() => {
      redeemScannedQr(selectedShop);
      setStatus('success');
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={sq.title}
    >
      <div className="fixed inset-0" onClick={() => setShowScanQrModal(false)} />

      <div className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-slide-up sm:animate-fade-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-navy via-indigo-950 to-brand text-white px-5 py-4 flex items-start justify-between gap-2 shrink-0">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase mb-1">
              <Camera className="w-3 h-3" />
              Quick Redeem
            </span>
            <h3 className="text-lg font-extrabold leading-tight">{sq.title}</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">{sq.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowScanQrModal(false)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto">
          {status === 'success' ? (
            <div className="py-5 text-center space-y-3 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg ring-8 ring-emerald-50">
                <CheckCircle2 className="w-11 h-11" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-soft text-amber-800 text-xs font-extrabold mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  +₹{selectedShop.reward} {sq.rewardAdded}
                </span>
                <h4 className="text-lg font-extrabold text-navy leading-snug">
                  {sq.successTitle}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  {language === 'hi'
                    ? `${selectedShop.shop}, ${selectedShop.area.split(',')[0]} पर +₹${selectedShop.reward} कैशबैक वॉलेट में जुड़ गया!`
                    : `Coupon Redeemed at ${selectedShop.shop}, ${selectedShop.area.split(',')[0]}! +₹${selectedShop.reward} Reward Added`}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-2.5 inline-flex items-center gap-2 text-xs font-mono font-bold text-navy">
                <QrCode className="w-4 h-4 text-brand" />
                <span>{selectedShop.code}</span>
              </div>

              <div className="pt-3 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStatus('ready')}
                  className="flex-1 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-navy text-xs font-extrabold transition tap-scale"
                >
                  {sq.scanAnother}
                </button>
                <button
                  type="button"
                  onClick={() => setShowScanQrModal(false)}
                  className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
                >
                  {sq.doneBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Styled Mock Camera Viewfinder */}
              <div className="relative mx-auto w-56 h-56 sm:w-60 sm:h-60 rounded-3xl bg-navy overflow-hidden flex items-center justify-center shadow-inner border-4 border-slate-900">
                {/* Subtle grid dots */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#7c3aed_1px,transparent_1px)] [background-size:14px_14px]" />

                {/* Corner Brackets */}
                <span className="absolute top-4 left-4 w-7 h-7 border-t-4 border-l-4 border-gold rounded-tl-xl" />
                <span className="absolute top-4 right-4 w-7 h-7 border-t-4 border-r-4 border-gold rounded-tr-xl" />
                <span className="absolute bottom-4 left-4 w-7 h-7 border-b-4 border-l-4 border-gold rounded-bl-xl" />
                <span className="absolute bottom-4 right-4 w-7 h-7 border-b-4 border-r-4 border-gold rounded-br-xl" />

                {/* Center QR Placeholder */}
                <div
                  className={`relative z-10 w-32 h-32 rounded-2xl bg-white/95 p-3 flex flex-col items-center justify-center shadow-xl transition-transform duration-300 ${
                    status === 'scanning' ? 'scale-105' : ''
                  }`}
                >
                  <QrCode className="w-20 h-20 text-navy" />
                  <span className="text-[9px] font-mono font-extrabold text-brand mt-0.5 truncate max-w-full">
                    {selectedShop.code}
                  </span>
                </div>

                {/* Animated Scanning Laser Line */}
                <div className="pointer-events-none absolute inset-x-5 h-1 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_16px_rgba(245,158,11,0.95)] animate-qr-scan" />

                {/* Viewfinder Hint */}
                <span className="absolute bottom-2.5 inset-x-0 text-center text-[10px] font-bold text-slate-300">
                  {status === 'scanning' ? sq.scanningText : sq.alignHint}
                </span>
              </div>

              {/* Shop Selector Pills (Demo Convenience) */}
              <div>
                <p className="text-[11px] font-extrabold text-navy mb-2 flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-brand" />
                  {sq.pickShop}
                </p>
                <div className="space-y-1.5">
                  {SCANNABLE_SHOP_QRS.map((item) => {
                    const isActive = item.id === selectedShop.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setSelectedShop(item)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition tap-scale ${
                          isActive
                            ? 'bg-brand-soft/60 border-brand'
                            : 'bg-slate-50 border-slate-200 hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-navy truncate">{item.shop}</p>
                          <p className="text-[10.5px] text-slate-500 truncate">{item.area}</p>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10.5px] font-extrabold">
                          +₹{item.reward}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={status === 'scanning'}
                onClick={handleSimulateScan}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-sm font-extrabold shadow-glow-purple hover:brightness-105 disabled:opacity-70 transition tap-scale"
              >
                <QrCode className="w-4 h-4 text-gold-light" />
                {status === 'scanning' ? sq.scanningText : `${sq.simulateBtn} (+₹${selectedShop.reward})`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
