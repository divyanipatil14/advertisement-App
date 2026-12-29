import React, { useMemo, useState } from 'react';
import { ReceiptText, ArrowDownLeft, ArrowUpRight, TicketPercent, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SectionHeader from '../common/SectionHeader';

const FILTER_KEYS = ['all', 'earned', 'pending', 'withdrawal', 'coupon'];

export default function TransactionHistory() {
  const { language, t, transactions } = useApp();
  const wp = t.walletPage;
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return transactions;
    return transactions.filter((tx) => tx.type === filter);
  }, [transactions, filter]);

  const statusBadge = (status) => {
    const label = wp.txStatuses[status] || status;
    if (status === 'Approved') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (status === 'Pending') {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  };

  const typeMeta = (type) => {
    switch (type) {
      case 'withdrawal':
        return { icon: ArrowUpRight, cls: 'bg-rose-50 text-rose-600' };
      case 'coupon':
        return { icon: TicketPercent, cls: 'bg-brand-soft text-brand' };
      case 'pending':
        return { icon: Clock, cls: 'bg-amber-100 text-amber-700' };
      default:
        return { icon: ArrowDownLeft, cls: 'bg-emerald-50 text-emerald-600' };
    }
  };

  const amountColor = (tx) => {
    if (tx.type === 'withdrawal') return 'text-rose-600';
    if (tx.type === 'coupon') return 'text-brand font-mono text-[11px]';
    if (tx.isXp) return 'text-amber-600';
    return 'text-emerald-600';
  };

  return (
    <section className="mt-6 lg:mt-8">
      <SectionHeader
        icon={ReceiptText}
        iconClass="bg-slate-200/80 text-navy"
        title={wp.txTitle}
        subtitle={wp.txSub}
      />

      {/* Filter Tabs */}
      <div className="px-4 lg:px-0 mb-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTER_KEYS.map((key) => {
            const isActive = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition tap-scale ${
                  isActive
                    ? 'bg-navy text-white border-navy shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
                }`}
              >
                {wp.txFilters[key]}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mx-4 lg:mx-0 rounded-2xl bg-white border border-slate-200/80 py-10 text-center text-xs font-semibold text-slate-400">
          {wp.noTxFound}
        </div>
      ) : (
        <>
          {/* MOBILE: Compact Stacked Cards (< md) */}
          <div className="md:hidden px-4 space-y-2.5">
            {filtered.map((tx) => {
              const meta = typeMeta(tx.type);
              const Icon = meta.icon;
              return (
                <div
                  key={tx.id}
                  className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.cls}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-extrabold text-navy leading-snug truncate">
                        {language === 'hi' ? tx.activityHi : tx.activity}
                      </p>
                      <p className="text-[10.5px] text-slate-500 font-medium mt-0.5">
                        {tx.date} • {wp.txTypes[tx.type]}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 mt-1">{tx.id}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className={`text-xs font-extrabold tabular-nums ${amountColor(tx)}`}>
                      {tx.amount}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold ${statusBadge(
                        tx.status
                      )}`}
                    >
                      {wp.txStatuses[tx.status] || tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DESKTOP / TABLET: Clean Structured Table (md+) */}
          <div className="hidden md:block px-4 lg:px-0">
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-4">{wp.txColumns.date}</th>
                      <th className="py-3 px-4">{wp.txColumns.activity}</th>
                      <th className="py-3 px-4">{wp.txColumns.type}</th>
                      <th className="py-3 px-4 text-right">{wp.txColumns.amount}</th>
                      <th className="py-3 px-4 text-center">{wp.txColumns.status}</th>
                      <th className="py-3 px-4 text-right">{wp.txColumns.txId}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filtered.map((tx) => {
                      const meta = typeMeta(tx.type);
                      const Icon = meta.icon;
                      return (
                        <tr key={tx.id} className="hover:bg-slate-50/70 transition">
                          <td className="py-3.5 px-4 text-slate-500 font-medium whitespace-nowrap">
                            {tx.date}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${meta.cls}`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className="font-bold text-navy">
                                {language === 'hi' ? tx.activityHi : tx.activity}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold">
                              {wp.txTypes[tx.type]}
                            </span>
                          </td>
                          <td
                            className={`py-3.5 px-4 text-right font-extrabold whitespace-nowrap tabular-nums ${amountColor(
                              tx
                            )}`}
                          >
                            {tx.amount}
                          </td>
                          <td className="py-3.5 px-4 text-center whitespace-nowrap">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${statusBadge(
                                tx.status
                              )}`}
                            >
                              {wp.txStatuses[tx.status] || tx.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-[11px] text-slate-400 whitespace-nowrap">
                            {tx.id}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
