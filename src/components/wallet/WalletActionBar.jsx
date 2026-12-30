import React, { useState } from 'react';
import {
  ArrowUpRight,
  ShieldCheck,
  Gift,
  Copy,
  Check,
  IndianRupee,
  QrCode,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { REFERRAL_CODE } from '../../data/walletData';

export default function WalletActionBar() {
  const { t, setShowWithdrawModal, setShowScanQrModal, showToast, cash } = useApp();
  const wp = t.walletPage;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_CODE);
    } catch {
      // Clipboard fallback silently ignored
    }
    setCopied(true);
    showToast(wp.referCopiedToast, 'success');
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="px-4 lg:px-0 mt-4 lg:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4">
      {/* Left: Prominent Withdraw Money & KYC Card */}
      <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-extrabold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {wp.kycBadge}
            </span>
            <p className="text-xs font-semibold text-slate-500 mt-2.5">
              {wp.minWithdrawNote}
            </p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <IndianRupee className="w-5 h-5" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => setShowWithdrawModal(true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-gradient-to-r from-navy via-slate-800 to-brand text-white text-xs sm:text-sm font-extrabold shadow-lg hover:brightness-110 transition-all tap-scale"
          >
            <span>{wp.withdrawBtn}</span>
            <span className="px-1.5 py-0.5 rounded-full bg-white/15 text-emerald-300 text-[11px] font-extrabold">
              ₹{cash.toFixed(0)}
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setShowScanQrModal(true)}
            className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-2xl bg-gold hover:bg-gold-light text-navy text-xs sm:text-sm font-extrabold shadow-glow-gold transition-all tap-scale shrink-0"
          >
            <QrCode className="w-4 h-4" />
            <span>{t.scanQr.btnLabel}</span>
          </button>
        </div>
      </div>

      {/* Right: Refer & Earn Banner */}
      <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-brand via-purple-700 to-indigo-800 text-white shadow-lg p-4 sm:p-5 relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/25 blur-2xl" />

        <div className="relative z-10 max-w-md">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold text-navy text-[10.5px] font-extrabold uppercase tracking-wide mb-2">
            <Gift className="w-3.5 h-3.5" />
            {wp.referTitle}
          </div>
          <p className="text-xs sm:text-[13px] text-white/90 font-medium leading-relaxed">
            {wp.referSub}
          </p>
        </div>

        {/* Copyable Referral Code Box */}
        <div className="relative z-10 shrink-0 rounded-2xl bg-navy-deep/65 border border-white/15 backdrop-blur-sm p-3 flex sm:flex-col items-center sm:items-stretch justify-between gap-2.5 min-w-[175px]">
          <div className="text-left sm:text-center">
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-slate-300">
              {wp.referCodeLabel}
            </p>
            <p className="text-sm font-extrabold tracking-widest text-gold-light mt-0.5">
              {REFERRAL_CODE}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition tap-scale ${
              copied
                ? 'bg-emerald-500 text-white'
                : 'bg-white text-navy hover:bg-gold-soft'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 stroke-[3px]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? wp.copied : wp.copyCode}
          </button>
        </div>
      </div>
    </section>
  );
}
