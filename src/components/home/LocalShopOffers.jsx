import React from 'react';
import { Store, QrCode, MapPin, CalendarClock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCAL_OFFERS_BY_CITY } from '../../data/mockData';
import SectionHeader from '../common/SectionHeader';

export default function LocalShopOffers() {
  const { language, t, selectedCity, setActiveCoupon, setShowCityModal } = useApp();
  const offers = LOCAL_OFFERS_BY_CITY[selectedCity.id] || LOCAL_OFFERS_BY_CITY.indore;
  const cityLabel = language === 'hi' ? selectedCity.shortHi : selectedCity.short;

  return (
    <section className="mt-6 mb-4">
      <SectionHeader
        icon={Store}
        iconClass="bg-emerald-100 text-emerald-700"
        title={`${t.localOffersTitle} (${cityLabel})`}
        subtitle={t.localOffersSub}
        actionLabel={language === 'hi' ? 'शहर बदलें' : 'Change City'}
        onAction={() => setShowCityModal(true)}
      />

      <div className="px-4 lg:px-0 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-3.5 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              {/* Shop Emblem + Discount Strip */}
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl">
                  {offer.emoji}
                </div>
                <span
                  className={`-mt-2 px-2 py-0.5 rounded-full ${offer.badgeColor} text-white text-[10px] font-extrabold shadow-sm whitespace-nowrap`}
                >
                  {offer.discount} {t.offLabel}
                </span>
              </div>

              {/* Offer Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[14.5px] font-extrabold text-navy truncate">
                    {offer.shop}
                  </h3>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-500">
                    <MapPin className="w-3 h-3 text-brand" />
                    {offer.distance}
                  </span>
                </div>

                <p className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                  {language === 'hi' ? offer.categoryHi : offer.category} • {offer.area}
                </p>

                <p className="text-[12.5px] font-bold text-slate-800 mt-1.5 leading-snug">
                  {language === 'hi' ? offer.headlineHi : offer.headline}
                </p>

                <div className="mt-3 pt-2.5 border-t border-dashed border-slate-200 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-500">
                    <CalendarClock className="w-3.5 h-3.5 text-amber-500" />
                    {t.validTill} {offer.validTill}
                  </span>

                  <button
                    onClick={() => setActiveCoupon(offer)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy hover:bg-brand text-white text-[11px] font-bold shadow-sm transition-colors tap-scale"
                  >
                    <QrCode className="w-3.5 h-3.5 text-gold-light" />
                    {t.getQrCoupon}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
