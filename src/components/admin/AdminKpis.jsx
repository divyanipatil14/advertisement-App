import React from 'react';
import { Users, ClipboardCheck, IndianRupee, ShieldAlert, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminKpis({ pendingAdsCount, openFraudCount }) {
  const { t } = useApp();
  const k = t.adminPage.kpis;

  const cards = [
    {
      id: 'users',
      label: k.activeUsers,
      value: '12,480',
      pill: k.growth,
      pillIcon: TrendingUp,
      pillCls: 'bg-emerald-500/20 text-emerald-300',
      icon: Users,
      wrapper: 'bg-gradient-to-br from-navy via-slate-900 to-indigo-950 text-white border-slate-800',
      iconBox: 'bg-brand/30 text-brand-light border border-brand-light/30',
      valueCls: 'text-white',
      dark: true,
    },
    {
      id: 'pending',
      label: k.pendingAds,
      value: `${pendingAdsCount} ${k.awaiting}`,
      icon: ClipboardCheck,
      wrapper: 'bg-gradient-to-br from-amber-50 via-gold-soft/70 to-white border-amber-200/90',
      iconBox: 'bg-gradient-to-br from-gold-light to-amber-500 text-navy shadow-glow-gold',
      valueCls: 'text-amber-700',
    },
    {
      id: 'revenue',
      label: k.revenue,
      value: '₹2,45,000',
      icon: IndianRupee,
      wrapper: 'bg-gradient-to-br from-brand-soft/60 via-white to-white border-violet-200/80',
      iconBox: 'bg-gradient-to-br from-brand-light to-indigo-700 text-white shadow-glow-purple',
      valueCls: 'text-brand',
    },
    {
      id: 'fraud',
      label: k.fraudAlerts,
      value: `${openFraudCount} ${k.highRisk}`,
      icon: ShieldAlert,
      wrapper: 'bg-white border-rose-200/90',
      iconBox: 'bg-rose-100 text-rose-600',
      valueCls: 'text-rose-600',
    },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const PillIcon = card.pillIcon;
        return (
          <div
            key={card.id}
            className={`rounded-2xl sm:rounded-3xl p-4 border shadow-card flex flex-col justify-between ${card.wrapper}`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBox}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              {card.pill && (
                <span
                  className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${card.pillCls}`}
                >
                  {PillIcon && <PillIcon className="w-3 h-3" />}
                  {card.pill}
                </span>
              )}
            </div>

            <div>
              <p
                className={`text-[11px] font-bold leading-tight ${
                  card.dark ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {card.label}
              </p>
              <p
                className={`text-lg sm:text-xl font-extrabold tracking-tight mt-1 leading-none tabular-nums ${card.valueCls}`}
              >
                {card.value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
