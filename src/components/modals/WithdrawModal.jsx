import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Smartphone, Landmark, IndianRupee, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MIN_WITHDRAWAL } from '../../data/walletData';

export default function WithdrawModal() {
  const { t, cash, showWithdrawModal, setShowWithdrawModal, withdrawMoney } = useApp();
  const wm = t.walletPage.withdrawModal;

  const [amount, setAmount] = useState('100');
  const [method, setMethod] = useState('upi'); // 'upi' | 'bank'
  const [upiId, setUpiId] = useState('aarav@okicici');
  const [accountNo, setAccountNo] = useState('XXXX XXXX 4821');
  const [ifsc, setIfsc] = useState('SBIN0001234');

  useEffect(() => {
    if (showWithdrawModal) {
      setAmount(cash >= MIN_WITHDRAWAL ? String(MIN_WITHDRAWAL) : '');
    }
  }, [showWithdrawModal, cash]);

  if (!showWithdrawModal) return null;

  const numericAmount = Number(amount);
  const belowMin = !Number.isFinite(numericAmount) || numericAmount < MIN_WITHDRAWAL;
  const aboveBalance = Number.isFinite(numericAmount) && numericAmount > cash;
  const isInvalid = belowMin || aboveBalance;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInvalid) return;
    const target = method === 'upi' ? upiId.trim() || 'aarav@okicici' : accountNo.trim() || 'Bank A/C';
    withdrawMoney({ amount: numericAmount, method, target });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/70 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={() => setShowWithdrawModal(false)} />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-slide-up sm:animate-fade-in"
      >
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mt-3 sm:hidden" />

        {/* Header */}
        <div className="bg-gradient-to-r from-navy via-slate-900 to-brand px-5 py-4 text-white flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold mb-1.5">
              <ShieldCheck className="w-3 h-3" />
              {t.walletPage.kycBadge}
            </span>
            <h3 className="text-lg font-extrabold leading-tight">{wm.title}</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">{wm.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowWithdrawModal(false)}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Available Balance Row */}
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-4 py-2.5">
            <span className="text-xs font-semibold text-slate-500">{wm.available}</span>
            <span className="text-base font-extrabold text-emerald-600 tabular-nums">
              ₹{cash.toFixed(2)}
            </span>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-extrabold text-navy mb-1.5">
              {wm.amountLabel}
            </label>
            <div className="relative">
              <IndianRupee className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="100"
                className="w-full rounded-2xl border-2 border-slate-200 focus:border-brand pl-9 pr-4 py-2.5 text-base font-extrabold text-navy focus:outline-none tabular-nums"
              />
            </div>

            {/* Quick Fill Chips */}
            <div className="mt-2 flex items-center gap-2">
              {[100, 125].map((preset) => (
                <button
                  type="button"
                  key={preset}
                  disabled={preset > cash}
                  onClick={() => setAmount(String(preset))}
                  className="px-3 py-1 rounded-full bg-slate-100 hover:bg-brand-soft hover:text-brand disabled:opacity-40 text-[11px] font-bold text-slate-700 transition tap-scale"
                >
                  ₹{preset}
                </button>
              ))}
              {cash >= MIN_WITHDRAWAL && (
                <button
                  type="button"
                  onClick={() => setAmount(String(Math.floor(cash)))}
                  className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[11px] font-bold transition tap-scale"
                >
                  Max (₹{Math.floor(cash)})
                </button>
              )}
            </div>

            {amount !== '' && aboveBalance && (
              <p className="text-[11px] font-bold text-rose-600 mt-1.5">{wm.maxError}</p>
            )}
            {amount !== '' && !aboveBalance && belowMin && (
              <p className="text-[11px] font-bold text-amber-600 mt-1.5">{wm.minError}</p>
            )}
            {cash < MIN_WITHDRAWAL && (
              <p className="text-[11px] font-bold text-amber-600 mt-1.5">{wm.minError}</p>
            )}
          </div>

          {/* Payout Method Toggle */}
          <div>
            <label className="block text-xs font-extrabold text-navy mb-2">
              {wm.methodLabel}
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMethod('upi')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border-2 text-xs font-extrabold transition tap-scale ${
                  method === 'upi'
                    ? 'bg-brand-soft/60 border-brand text-brand'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                {wm.upi}
              </button>
              <button
                type="button"
                onClick={() => setMethod('bank')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border-2 text-xs font-extrabold transition tap-scale ${
                  method === 'bank'
                    ? 'bg-brand-soft/60 border-brand text-brand'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Landmark className="w-4 h-4" />
                {wm.bank}
              </button>
            </div>
          </div>

          {/* Method Details */}
          {method === 'upi' ? (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                {wm.upiIdLabel}
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {wm.accountLabel}
                </label>
                <input
                  type="text"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  {wm.ifscLabel}
                </label>
                <input
                  type="text"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-bold text-navy focus:outline-none focus:ring-2 focus:ring-brand/30"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isInvalid}
            className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-extrabold transition tap-scale ${
              isInvalid
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-glow-purple hover:brightness-105'
            }`}
          >
            <span>{wm.submit}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <p className="text-[10.5px] text-center text-slate-400 font-medium">
            {wm.processingNote}
          </p>
        </div>
      </form>
    </div>
  );
}
