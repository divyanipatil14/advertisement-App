import React, { useMemo, useState } from 'react';
import { ListFilter, MapPin, Eye, QrCode, IndianRupee } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SectionHeader from '../common/SectionHeader';

const FILTERS = [
  { id: 'all', key: 'all' },
  { id: 'Active', key: 'active' },
  { id: 'Pending Approval', key: 'pending' },
  { id: 'Completed', key: 'completed' },
  { id: 'Rejected', key: 'rejected' },
];

export default function CampaignsList() {
  const { language, t, advertiserCampaigns } = useApp();
  const cp = t.advertiserPage.campaigns;
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return advertiserCampaigns;
    return advertiserCampaigns.filter((c) => c.status === filter);
  }, [advertiserCampaigns, filter]);

  const statusBadgeCls = (status) => {
    if (status === 'Active') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'Pending Approval') return 'bg-amber-50 text-amber-700 border-amber-200';
    if (status === 'Rejected') return 'bg-rose-50 text-rose-700 border-rose-200';
    return 'bg-indigo-50 text-indigo-700 border-indigo-200';
  };

  return (
    <section className="mt-6 lg:mt-8 mb-4">
      <SectionHeader
        icon={ListFilter}
        iconClass="bg-slate-200/80 text-navy"
        title={cp.title}
        subtitle={cp.subtitle}
      />

      {/* Filter Tabs */}
      <div className="px-4 lg:px-0 mb-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTERS.map(({ id, key }) => {
            const isActive = filter === id;
            return (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition tap-scale ${
                  isActive
                    ? 'bg-navy text-white border-navy shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
                }`}
              >
                {cp.filters[key]}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mx-4 lg:mx-0 rounded-2xl bg-white border border-slate-200/80 py-10 text-center text-xs font-semibold text-slate-400">
          {cp.empty}
        </div>
      ) : (
        <>
          {/* MOBILE: Compact Stacked Cards (< md) */}
          <div className="md:hidden px-4 space-y-3">
            {filtered.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <h4 className="text-[13.5px] font-extrabold text-navy leading-snug truncate">
                      {language === 'hi' ? c.nameHi : c.name}
                    </h4>
                    <p className="text-[11px] font-medium text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <span>{language === 'hi' ? c.adTypeHi : c.adType}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-brand" />
                        {c.city}
                      </span>
                    </p>
                    {c.rejectReason && (
                      <p className="text-[10.5px] font-semibold text-rose-600 mt-1">
                        Reason: {c.rejectReason}
                      </p>
                    )}
                  </div>

                  <span
                    className={`shrink-0 px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold ${statusBadgeCls(
                      c.status
                    )}`}
                  >
                    {cp.statuses[c.status] || c.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-100 text-center">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">{cp.columns.spent}</p>
                    <p className="text-xs font-extrabold text-navy mt-0.5 flex items-center justify-center">
                      <IndianRupee className="w-3 h-3" />
                      {c.budgetSpent.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">{cp.columns.views}</p>
                    <p className="text-xs font-extrabold text-brand mt-0.5 flex items-center justify-center gap-0.5">
                      <Eye className="w-3 h-3" />
                      {c.verifiedViews.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400">{cp.columns.qr}</p>
                    <p className="text-xs font-extrabold text-emerald-700 mt-0.5 flex items-center justify-center gap-0.5">
                      <QrCode className="w-3 h-3" />
                      {c.qrRedeemed}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP / TABLET: Structured Table (md+) */}
          <div className="hidden md:block px-4 lg:px-0">
            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-4">{cp.columns.name}</th>
                      <th className="py-3 px-4">{cp.columns.type}</th>
                      <th className="py-3 px-4">{cp.columns.city}</th>
                      <th className="py-3 px-4 text-right">{cp.columns.spent}</th>
                      <th className="py-3 px-4 text-right">{cp.columns.views}</th>
                      <th className="py-3 px-4 text-center">{cp.columns.qr}</th>
                      <th className="py-3 px-4 text-center">{cp.columns.status}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filtered.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3.5 px-4">
                          <p className="font-extrabold text-navy">
                            {language === 'hi' ? c.nameHi : c.name}
                          </p>
                          <p className="text-[10.5px] font-mono text-slate-400 mt-0.5">{c.id}</p>
                          {c.rejectReason && (
                            <p className="text-[10.5px] font-semibold text-rose-600 mt-1">
                              Reason: {c.rejectReason}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-md bg-brand-soft/60 text-brand text-[11px] font-bold whitespace-nowrap">
                            {language === 'hi' ? c.adTypeHi : c.adType}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-semibold whitespace-nowrap">
                          {c.city}
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-navy whitespace-nowrap tabular-nums">
                          ₹{c.budgetSpent.toLocaleString('en-IN')}
                          <span className="text-[10px] font-medium text-slate-400 block">
                            / ₹{c.budget.toLocaleString('en-IN')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-brand whitespace-nowrap tabular-nums">
                          {c.verifiedViews.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 px-4 text-center font-extrabold text-emerald-700 whitespace-nowrap tabular-nums">
                          {c.qrRedeemed}
                        </td>
                        <td className="py-3.5 px-4 text-center whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${statusBadgeCls(
                              c.status
                            )}`}
                          >
                            {cp.statuses[c.status] || c.status}
                          </span>
                        </td>
                      </tr>
                    ))}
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
