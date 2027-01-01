import React, { useMemo, useState } from 'react';
import { ShoppingBag, Coins, MapPin, Tag, QrCode, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHOPPING_DEALS } from '../data/upgradeData';

const CATEGORIES = [
  { id: 'all', en: 'All Deals', hi: 'सभी डील्स' },
  { id: 'local', en: 'Local Indore', hi: 'लोकल इंदौर' },
  { id: 'food', en: 'Food & Café', hi: 'फ़ूड और कैफे' },
  { id: 'electronics', en: 'Electronics', hi: 'इलेक्ट्रॉनिक्स' },
  { id: 'fashion', en: 'Fashion', hi: 'फैशन' },
];

export default function ShoppingScreen() {
  const { language, t, xp, redeemShoppingDeal, setShowScanQrModal } = useApp();
  const up = t.upgrade;
  const [cat, setCat] = useState('all');

  const deals = useMemo(() => {
    if (cat === 'all') return SHOPPING_DEALS;
    return SHOPPING_DEALS.filter((d) => d.category === cat);
  }, [cat]);

  return (
    <div className="animate-fade-in w-full px-4 lg:px-6 xl:px-8 pt-4 lg:py-5 space-y-5">
      {/* Header Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-5 sm:p-6 text-white shadow-lg">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gold/25 blur-2xl" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase mb-2">
              <ShoppingBag className="w-3 h-3" />
              {up.navShop} • Deals
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-tight">
              {up.shoppingZoneTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
              {up.shoppingZoneSub}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-gold-light text-xs font-extrabold tabular-nums">
              <Coins className="w-4 h-4 text-gold" />
              {xp.toLocaleString('en-IN')} XP
            </span>
            <button
              type="button"
              onClick={() => setShowScanQrModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gold hover:bg-gold-light text-navy text-xs font-extrabold shadow-glow-gold transition tap-scale"
            >
              <QrCode className="w-4 h-4" />
              <span>{t.scanQr.btnLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((c) => {
          const isActive = cat === c.id;
          return (
            <button
              type="button"
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition tap-scale ${
                isActive
                  ? 'bg-navy text-white border-navy shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
              }`}
            >
              {language === 'hi' ? c.hi : c.en}
            </button>
          );
        })}
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="group rounded-3xl bg-white border border-slate-200/80 shadow-card hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative h-44 bg-navy overflow-hidden">
                <img
                  src={deal.image}
                  alt={language === 'hi' ? deal.titleHi : deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold shadow">
                  <Tag className="w-3 h-3" />
                  {deal.discountTag}
                </span>

                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-navy/75 backdrop-blur-sm border border-white/20 text-gold-light text-[10px] font-extrabold">
                  {language === 'hi' ? deal.badgeHi : deal.badge}
                </span>

                <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold shadow">
                  <Coins className="w-3 h-3" />
                  {up.useCoinsLabel} {deal.coinsDiscount} {up.coinsShort}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-brand truncate">{deal.store}</span>
                  <span className="inline-flex items-center gap-0.5 text-slate-500 shrink-0">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {deal.isLocal ? 'Indore' : 'Online'}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-navy leading-snug line-clamp-2">
                  {language === 'hi' ? deal.titleHi : deal.title}
                </h3>

                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-lg font-extrabold text-navy tabular-nums">
                    ₹{deal.price}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 line-through tabular-nums">
                    ₹{deal.oldPrice}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0">
              <button
                type="button"
                onClick={() => redeemShoppingDeal(deal)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-gradient-to-r from-navy to-brand hover:brightness-110 text-white text-xs font-extrabold transition tap-scale shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-light" />
                <span>{up.redeemShopBtn}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
