import React from 'react';
import { Megaphone, Eye, MousePointerClick, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdvertiserKpis() {
  const { t, advertiserCampaigns, adBudgetRemaining } = useApp();
  const k = t.advertiserPage.kpis;

  const activeCount = advertiserCampaigns.filter((c) => c.status === 'Active').length;
  const totalViews = 18450;
  const totalClicks = 1240;

  const cards = [
    {
      id: 'active',
      label: k.activeCampaigns,
      value: `${activeCount} ${k.liveUnit}`,
      icon: Megaphone,
      wrapper: 'bg-gradient-to-br from-navy via-slate-900 to-indigo-950 text-white border-slate-800',
      iconBox: 'bg-brand/30 text-brand-light border border-brand-light/30',
      valueCls: 'text-white',
      dark: true,
    },
    {
      id: 'views',
      label: k.verifiedViews,
      value: totalViews.toLocaleString('en-IN'),
      icon: Eye,
      wrapper: 'bg-gradient-to-br from-brand-soft/60 via-white to-white border-violet-200/80',
      iconBox: 'bg-gradient-to-br from-brand-light to-indigo-700 text-white shadow-glow-purple',
      valueCls: 'text-brand',
    },
    {
      id: 'clicks',
      label: k.qualifiedClicks,
      value: totalClicks.toLocaleString('en-IN'),
      icon: MousePointerClick,
      wrapper: 'bg-gradient-to-br from-amber-50 via-gold-soft/60 to-white border-amber-200/90',
      iconBox: 'bg-gradient-to-br from-gold-light to-amber-500 text-navy shadow-glow-gold',
      valueCls: 'text-amber-700',
    },
    {
      id: 'budget',
      label: k.remainingBudget,
      value: `₹${adBudgetRemaining.toLocaleString('en-IN')}`,
      icon: Wallet,
      wrapper: 'bg-white border-emerald-200/90',
      iconBox: 'bg-emerald-100 text-emerald-700',
      valueCls: 'text-emerald-700',
    },
  ];

  return (
    <section className="px-4 lg:px-0 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`rounded-2xl sm:rounded-3xl p-4 border shadow-card hover:shadow-md transition-all duration-200 flex flex-col justify-between ${card.wrapper}`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBox}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              {card.id === 'active' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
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
                className={`text-lg sm:text-2xl font-extrabold tracking-tight mt-1 leading-none tabular-nums ${card.valueCls}`}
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
