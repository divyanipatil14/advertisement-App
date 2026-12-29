import React from 'react';
import { MapPin, Check, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CITIES } from '../../data/mockData';

export default function CitySelectorModal() {
  const { language, t, selectedCity, selectCity, showCityModal, setShowCityModal } = useApp();

  if (!showCityModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy/60 backdrop-blur-[2px]">
      <div className="fixed inset-0" onClick={() => setShowCityModal(false)} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:pb-5 shadow-2xl animate-slide-up sm:animate-fade-in">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-extrabold text-navy">{t.selectCity}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.selectCitySub}</p>
          </div>
          <button
            onClick={() => setShowCityModal(false)}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {CITIES.map((city) => {
            const isSelected = city.id === selectedCity.id;
            return (
              <button
                key={city.id}
                onClick={() => selectCity(city)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl border transition tap-scale ${
                  isSelected
                    ? 'bg-brand-soft/60 border-brand text-navy'
                    : 'bg-slate-50 border-slate-200/70 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-brand text-white' : 'bg-white text-slate-500 border border-slate-200'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold leading-tight">
                      {language === 'hi' ? city.nameHi : city.name}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {city.offersCount} {language === 'hi' ? 'लोकल ऑफर्स' : 'local offers active'}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3px]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
