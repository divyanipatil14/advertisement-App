import React from 'react';
import { QrCode, MapPin, CalendarClock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SAVED_COUPONS } from '../../data/communityData';

export default function MyCouponsPanel() {
  const { language, t, setActiveCoupon } = useApp();
  const pp = t.profilePage;

  return (
    <div className="space-y-3.5">
      <h3 className="text-sm font-extrabold text-navy">{pp.couponsTitle}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SAVED_COUPONS.map((coupon) => (
          <div
            key={coupon.id}
            className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl shrink-0">
                {coupon.emoji}
              </div>
              <div className="min-w-0">
                <span className="inline-block px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark text-[10px] font-extrabold mb-1">
                  {coupon.discount} {t.offLabel}
                </span>
                <h4 className="text-sm font-extrabold text-navy truncate">{coupon.shop}</h4>
                <p className="text-[11px] text-slate-500 flex items-center gap-0.5 truncate mt-0.5">
                  <MapPin className="w-3 h-3 text-brand" />
                  {coupon.area}
                </p>
                <p className="text-xs font-bold text-slate-700 mt-1 leading-snug">
                  {language === 'hi' ? coupon.headlineHi : coupon.headline}
                </p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-dashed border-slate-200 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-500">
                <CalendarClock className="w-3.5 h-3.5 text-amber-500" />
                {t.validTill} {coupon.validTill}
              </span>
              <button
                onClick={() => setActiveCoupon(coupon)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-navy hover:bg-brand text-white text-[11px] font-bold transition tap-scale"
              >
                <QrCode className="w-3.5 h-3.5 text-gold-light" />
                {pp.viewQr}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
