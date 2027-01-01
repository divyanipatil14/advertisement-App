import React from 'react';
import { Coins, Wallet, TrendingUp, Clock, TicketPercent } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function WalletOverviewCards() {
  const { t, xp, cash, pendingCash, totalEarnings, todayEarnings, couponsCount } = useApp();
  const up = t.upgrade;
  const c = t.walletPage.cards;

  const cards = [
    {
      id: 'xp',
      title: up.coinsLabel,
      value: `${xp.toLocaleString('en-IN')} XP`,
      note: up.coinsNote,
      icon: Coins,
      wrapper: 'bg-gradient-to-br from-amber-50 via-gold-soft/70 to-white border-amber-200/90',
      iconBox: 'bg-gradient-to-br from-gold-light to-amber-500 text-navy shadow-glow-gold',
      valueColor: 'text-amber-700',
    },
    {
      id: 'total',
      title: up.totalEarningsLabel,
      value: `₹${totalEarnings.toFixed(2)}`,
      note: up.totalEarningsNote,
      icon: TrendingUp,
      wrapper: 'bg-gradient-to-br from-brand-soft/60 via-white to-white border-violet-200/80',
      iconBox: 'bg-gradient-to-br from-brand-light to-indigo-700 text-white shadow-glow-purple',
      valueColor: 'text-brand',
      pill: `+₹${todayEarnings} ${up.todayEarningsLabel}`,
    },
    {
      id: 'cash',
      title: up.redeemableLabel,
      value: `₹${cash.toFixed(2)}`,
      note: up.redeemableNote,
      icon: Wallet,
      wrapper: 'bg-gradient-to-br from-navy via-slate-900 to-emerald-950 border-emerald-500/30 text-white',
      iconBox: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30',
      valueColor: 'text-emerald-300',
      dark: true,
    },
    {
      id: 'pending',
      title: c.pendingTitle,
      value: `₹${pendingCash.toFixed(2)}`,
      note: `${couponsCount} ${c.couponsUnit} ${c.couponsTitle}`,
      icon: Clock,
      wrapper: 'bg-white border-amber-200/80',
      iconBox: 'bg-amber-100 text-amber-600',
      valueColor: 'text-amber-600',
      secondaryIcon: TicketPercent,
    },
  ];

  return (
    <section className="px-4 lg:px-0 pt-4 lg:pt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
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
              {card.pill && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9.5px] font-extrabold truncate max-w-[65%]">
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
                {card.title}
              </p>
              <p
                className={`text-lg sm:text-xl font-extrabold tracking-tight mt-1 leading-none tabular-nums ${card.valueColor}`}
              >
                {card.value}
              </p>
              <p
                className={`text-[10.5px] font-medium mt-1.5 leading-snug ${
                  card.dark ? 'text-slate-300/80' : 'text-slate-500'
                }`}
              >
                {card.note}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
