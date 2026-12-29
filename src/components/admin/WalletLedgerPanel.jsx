import React from 'react';
import { Lock, CheckCircle2, PauseCircle, ShieldCheck, Smartphone, Landmark } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function WalletLedgerPanel({
  withdrawals,
  ledger,
  onApproveWithdrawal,
  onHoldWithdrawal,
}) {
  const { t } = useApp();
  const l = t.adminPage.ledger;

  const typeBadge = (type) => {
    if (type === 'Credit') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (type === 'Debit') return 'bg-rose-50 text-rose-700 border-rose-200';
    return 'bg-gold-soft text-gold-dark border-amber-200';
  };

  return (
    <div className="space-y-6">
      {/* SECTION 1: Pending Withdrawal Requests */}
      <div className="space-y-3">
        <div>
          <h3 className="text-[15px] font-extrabold text-navy">{l.withdrawalsTitle}</h3>
          <p className="text-[11px] text-slate-500 font-medium">{l.withdrawalsSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {withdrawals.map((req) => (
            <div
              key={req.id}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[10px] font-extrabold">
                    {req.method === 'UPI' ? (
                      <Smartphone className="w-3 h-3" />
                    ) : (
                      <Landmark className="w-3 h-3" />
                    )}
                    {req.method}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9.5px] font-extrabold ${
                      req.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-700'
                        : req.status === 'On Hold'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                <p className="text-sm font-extrabold text-navy truncate">{req.user}</p>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">{req.destination}</p>

                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-emerald-700 tabular-nums">
                    ₹{req.amount.toFixed(2)}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-600">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    {req.kyc}
                  </span>
                </div>
              </div>

              {req.status === 'Pending' && (
                <div className="flex gap-2 pt-2.5 border-t border-slate-100">
                  <button
                    onClick={() => onApproveWithdrawal(req)}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition tap-scale"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {l.approve}
                  </button>
                  <button
                    onClick={() => onHoldWithdrawal(req)}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-extrabold transition tap-scale"
                  >
                    <PauseCircle className="w-3.5 h-3.5" />
                    {l.hold}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Audit-Ready Immutable Wallet Ledger */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-extrabold text-navy">{l.auditTitle}</h3>
            <p className="text-[11px] text-slate-500 font-medium">{l.auditSub}</p>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy text-gold-light text-[10.5px] font-extrabold">
            <Lock className="w-3 h-3" />
            {l.immutableBadge}
          </span>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-2.5">
          {ledger.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5 space-y-1.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold text-slate-400">{row.id}</span>
                <span className={`px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold ${typeBadge(row.type)}`}>
                  {row.type}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-navy">{row.user}</span>
                <span className="font-extrabold tabular-nums text-navy">{row.amount}</span>
              </div>
              <p className="text-[11px] text-slate-500">
                {row.prevBalance} → <strong className="text-navy">{row.newBalance}</strong>
              </p>
              <p className="text-[11px] text-slate-600 italic">{row.note}</p>
            </div>
          ))}
        </div>

        {/* Desktop Immutable Table */}
        <div className="hidden md:block rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/80 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Transaction ID</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Prev Balance</th>
                  <th className="py-3 px-4 text-right">New Balance</th>
                  <th className="py-3 px-4">Admin Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ledger.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3 px-4 text-slate-500 font-medium whitespace-nowrap">
                      {row.timestamp}
                    </td>
                    <td className="py-3 px-4 font-bold text-navy whitespace-nowrap">{row.user}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {row.id}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${typeBadge(
                          row.type
                        )}`}
                      >
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-navy whitespace-nowrap tabular-nums">
                      {row.amount}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-500 font-semibold whitespace-nowrap tabular-nums">
                      {row.prevBalance}
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-emerald-700 whitespace-nowrap tabular-nums">
                      {row.newBalance}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
