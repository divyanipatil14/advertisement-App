import React, { useState } from 'react';
import {
  BarChart3,
  MapPin,
  ArrowRight,
  ClipboardCheck,
  Wallet,
  ShieldAlert,
  Flag,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ADMIN_REVENUE_SERIES, ADMIN_CITY_USERS } from '../../data/adminData';

export default function AdminAnalytics({
  onJumpTab,
  pendingAdsCount,
  pendingWithdrawalsCount,
  openFraudCount,
  flaggedCount,
}) {
  const { language, t } = useApp();
  const a = t.adminPage.analytics;
  const [hoveredIdx, setHoveredIdx] = useState(5);

  const maxRev = Math.max(...ADMIN_REVENUE_SERIES.map((d) => d.revenue));
  const activePoint = ADMIN_REVENUE_SERIES[hoveredIdx];

  const quickActions = [
    {
      label: a.reviewAds,
      count: pendingAdsCount,
      tab: 'approvals',
      icon: ClipboardCheck,
      cls: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100',
    },
    {
      label: a.checkWithdrawals,
      count: pendingWithdrawalsCount,
      tab: 'ledger',
      icon: Wallet,
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100',
    },
    {
      label: a.inspectFraud,
      count: openFraudCount,
      tab: 'fraud',
      icon: ShieldAlert,
      cls: 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100',
    },
    {
      label: a.moderateContent,
      count: flaggedCount,
      tab: 'moderation',
      icon: Flag,
      cls: 'bg-brand-soft/60 border-violet-200 text-brand hover:bg-brand-soft',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Revenue Bar Chart */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-extrabold text-navy leading-tight">
                  {a.revenueTitle}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">{a.revenueSub}</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-navy text-gold-light text-xs font-extrabold tabular-nums">
              {activePoint.label}: ₹{activePoint.revenue.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-4 border-b border-slate-200">
            {ADMIN_REVENUE_SERIES.map((item, idx) => {
              const heightPct = Math.round((item.revenue / maxRev) * 100);
              const isSelected = idx === hoveredIdx;
              return (
                <button
                  key={item.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className="flex-1 h-full flex flex-col items-center justify-end group focus:outline-none"
                >
                  <div
                    className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-t from-brand to-indigo-400 shadow-glow-purple'
                        : 'bg-brand/35 group-hover:bg-brand/70'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-3 mt-2">
            {ADMIN_REVENUE_SERIES.map((item, idx) => (
              <span
                key={item.label}
                className={`flex-1 text-center text-[11px] font-bold ${
                  idx === hoveredIdx ? 'text-brand' : 'text-slate-400'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* City-Wise Active Users */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/80 shadow-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-extrabold text-navy leading-tight">
                  {a.citiesTitle}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">{a.citiesSub}</p>
              </div>
            </div>

            <div className="space-y-4">
              {ADMIN_CITY_USERS.map((item) => (
                <div key={item.city}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-extrabold text-navy">
                      {language === 'hi' ? item.cityHi : item.city}
                    </span>
                    <span className="font-bold text-slate-500 tabular-nums">
                      {item.users.toLocaleString('en-IN')} ({item.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-500`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 px-1">
          {a.quickActions}
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.tab}
                onClick={() => onJumpTab(qa.tab)}
                className={`rounded-2xl border p-3.5 text-left transition tap-scale flex flex-col justify-between gap-2 ${qa.cls}`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5" />
                  <span className="text-lg font-extrabold tabular-nums">{qa.count}</span>
                </div>
                <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                  <span className="truncate">{qa.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
