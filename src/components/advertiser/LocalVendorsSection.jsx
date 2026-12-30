import React, { useState, useMemo } from 'react';
import {
  BadgeCheck,
  Star,
  MapPin,
  Clock,
  Send,
  Printer,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCAL_VENDORS, VENDOR_SERVICES } from '../../data/marketplaceData';

export default function LocalVendorsSection() {
  const {
    language,
    t,
    selectedCity,
    selectedArea,
    setSelectedVendorForQuote,
    vendorQuotes,
  } = useApp();
  const vp = t.vendors;
  const [cityFilter, setCityFilter] = useState('all');

  const isAreaHighlight =
    selectedCity?.id === 'indore' && selectedArea?.id && selectedArea.id !== 'all';

  const filteredVendors = useMemo(() => {
    const base =
      cityFilter === 'all'
        ? LOCAL_VENDORS
        : LOCAL_VENDORS.filter((v) => v.city.toLowerCase() === cityFilter);
    if (!isAreaHighlight) return base;
    return [...base].sort((a, b) => {
      const aMatch = a.areaIds?.includes(selectedArea.id) ? 0 : 1;
      const bMatch = b.areaIds?.includes(selectedArea.id) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [cityFilter, isAreaHighlight, selectedArea]);

  const serviceLabel = (serviceId) => {
    const found = VENDOR_SERVICES.find((s) => s.id === serviceId);
    if (!found) return serviceId;
    return language === 'hi' ? found.labelHi : found.label;
  };

  return (
    <section className="px-4 lg:px-0 mt-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-soft text-amber-800 text-[10px] font-extrabold uppercase tracking-wide">
              <Printer className="w-3 h-3" />
              {vp.badge}
            </span>
            {vendorQuotes.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">
                <CheckCircle2 className="w-3 h-3" />
                {vendorQuotes.length} {vp.quotesTracker}
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-navy">{vp.title}</h3>
          <p className="text-xs text-slate-500 font-medium mt-0.5">{vp.subtitle}</p>
        </div>

        {/* City filter pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-1">
          {[
            { id: 'all', label: vp.filterAll },
            { id: 'indore', label: language === 'hi' ? 'इंदौर' : 'Indore' },
            { id: 'bhopal', label: language === 'hi' ? 'भोपाल' : 'Bhopal' },
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCityFilter(item.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition tap-scale ${
                cityFilter === item.id
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredVendors.map((vendor) => {
          const alreadyQuoted = vendorQuotes.some((q) => q.vendorId === vendor.id);
          const isAreaMatch = isAreaHighlight && vendor.areaIds?.includes(selectedArea.id);
          return (
            <div
              key={vendor.id}
              className={`rounded-3xl bg-white border shadow-card p-4 flex flex-col justify-between gap-3 min-w-0 hover:border-brand/40 transition ${
                isAreaMatch ? 'border-brand ring-2 ring-brand/15' : 'border-slate-200/80'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${vendor.accentBg} text-white flex items-center justify-center font-extrabold text-sm shadow-md shrink-0`}
                >
                  {vendor.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h4 className="text-sm font-extrabold text-navy leading-tight">
                      {language === 'hi' ? vendor.nameHi : vendor.name}
                    </h4>
                    {isAreaMatch && (
                      <span className="px-1.5 py-0.5 rounded-md bg-brand text-white text-[9px] font-extrabold uppercase">
                        {t.areaSelector.matchBadge}
                      </span>
                    )}
                    {vendor.verified && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[9.5px] font-extrabold border border-emerald-200">
                        <BadgeCheck className="w-3 h-3" />
                        {vp.verifiedBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-semibold text-brand mt-0.5">
                    {language === 'hi' ? vendor.categoryHi : vendor.category}
                  </p>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {vendor.area}, {vendor.city}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-amber-600 font-bold">
                      <Star className="w-3 h-3 fill-gold text-gold" />
                      {vendor.rating} ({vendor.orders} {vp.ordersDone})
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'hi' ? vendor.noteHi : vendor.note}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {vendor.services.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-bold"
                  >
                    {serviceLabel(s)}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="font-semibold text-slate-500">
                    {vp.startingFrom}{' '}
                    <strong className="text-navy tabular-nums">{vendor.startingPrice}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                    <Clock className="w-3 h-3 text-brand" />
                    {language === 'hi' ? vendor.turnaroundHi : vendor.turnaround}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedVendorForQuote(vendor)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition tap-scale ${
                    alreadyQuoted
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-navy hover:bg-brand text-white'
                  }`}
                >
                  {alreadyQuoted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {vp.sentBadge}
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      {vp.requestQuoteBtn}
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
