import React from 'react';
import { Store, QrCode, MapPin, CalendarClock, ScanLine, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INDORE_AREAS, LOCAL_OFFERS_BY_CITY } from '../../data/mockData';
import SectionHeader from '../common/SectionHeader';

export default function LocalShopOffers() {
  const {
    language,
    t,
    selectedCity,
    selectedArea,
    selectArea,
    setActiveCoupon,
    setShowScanQrModal,
  } = useApp();

  const rawOffers = LOCAL_OFFERS_BY_CITY[selectedCity.id] || LOCAL_OFFERS_BY_CITY.indore;
  const isFilteringIndoreArea = selectedCity.id === 'indore' && selectedArea?.id && selectedArea.id !== 'all';

  // Prioritize matching area offers first when an Indore mohalla is chosen
  const offers = isFilteringIndoreArea
    ? [...rawOffers].sort((a, b) => {
        const aMatch = a.areaId === selectedArea.id ? 0 : 1;
        const bMatch = b.areaId === selectedArea.id ? 0 : 1;
        return aMatch - bMatch;
      })
    : rawOffers;

  const cityLabel = isFilteringIndoreArea
    ? language === 'hi'
      ? `${selectedArea.nameHi}, इंदौर`
      : `${selectedArea.name}, Indore`
    : language === 'hi'
      ? selectedCity.shortHi
      : selectedCity.short;

  return (
    <section className="mt-6 mb-4">
      <SectionHeader
        icon={Store}
        iconClass="bg-emerald-100 text-emerald-700"
        title={`${t.localOffersTitle} (${cityLabel})`}
        subtitle={t.localOffersSub}
        actionLabel={t.scanQr.btnLabel}
        onAction={() => setShowScanQrModal(true)}
      />

      {/* Active Area Filter Pill */}
      {isFilteringIndoreArea && (
        <div className="px-4 lg:px-0 mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft border border-brand/25 text-brand text-[11px] font-extrabold">
            <MapPin className="w-3.5 h-3.5" />
            {t.areaSelector.showingFor}:{' '}
            {language === 'hi' ? selectedArea.nameHi : selectedArea.name}
          </span>
          <button
            type="button"
            onClick={() => selectArea(INDORE_AREAS[0])}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition"
          >
            <X className="w-3 h-3" />
            {t.areaSelector.resetAll}
          </button>
        </div>
      )}

      <div className="px-4 lg:px-0 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
        {offers.map((offer) => {
          const isMatch = isFilteringIndoreArea && offer.areaId === selectedArea.id;
          return (
            <div
              key={offer.id}
              className={`rounded-2xl bg-white border shadow-card p-3.5 hover:shadow-md transition-all duration-200 ${
                isMatch ? 'border-brand ring-2 ring-brand/15' : 'border-slate-200/80'
              } ${isFilteringIndoreArea && !isMatch ? 'opacity-70 hover:opacity-100' : ''}`}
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
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <h3 className="text-[14.5px] font-extrabold text-navy truncate">
                        {offer.shop}
                      </h3>
                      {isMatch && (
                        <span className="px-1.5 py-0.5 rounded-md bg-brand text-white text-[9px] font-extrabold uppercase">
                          {t.areaSelector.matchBadge}
                        </span>
                      )}
                    </div>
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

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setShowScanQrModal(true)}
                        className="w-8 h-8 rounded-full bg-gold-soft hover:bg-gold border border-amber-200 text-navy flex items-center justify-center transition tap-scale"
                        aria-label={t.scanQr.title}
                        title={t.scanQr.title}
                      >
                        <ScanLine className="w-3.5 h-3.5 text-amber-700" />
                      </button>
                      <button
                        onClick={() => setActiveCoupon(offer)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy hover:bg-brand text-white text-[11px] font-bold shadow-sm transition-colors tap-scale"
                      >
                        <QrCode className="w-3.5 h-3.5 text-gold-light" />
                        {t.getQrCoupon}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
