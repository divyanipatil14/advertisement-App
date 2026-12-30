import React, { useState, useRef, useEffect } from 'react';
import { MapPin, ChevronDown, Check, Navigation } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CITIES, INDORE_AREAS } from '../../data/mockData';

export default function CityAreaDropdown({ mobile = false }) {
  const { language, t, selectedCity, selectedArea, selectCity, selectArea } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const as = t.areaSelector;

  const isIndore = selectedCity.id === 'indore';
  const quickCities = CITIES.filter((c) => ['indore', 'bhopal', 'ujjain'].includes(c.id));

  const pillLabel = isIndore && selectedArea?.id !== 'all'
    ? language === 'hi'
      ? `${selectedArea.nameHi}, इंदौर`
      : `${selectedArea.name}, Indore`
    : language === 'hi'
      ? selectedCity.nameHi
      : selectedCity.name;

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${mobile ? 'max-w-[54%]' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 rounded-full border transition tap-scale w-full ${
          mobile
            ? 'px-2.5 py-1.5 bg-white/10 hover:bg-white/15 border-white/15 text-white'
            : 'px-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 border-slate-200 text-navy'
        }`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <MapPin className={`w-3.5 h-3.5 shrink-0 ${mobile ? 'text-gold-light' : 'text-brand'}`} />
        <span className={`font-bold truncate ${mobile ? 'text-[11px]' : 'text-xs whitespace-nowrap'}`}>
          {pillLabel}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          } ${mobile ? 'text-slate-300' : 'text-slate-500'}`}
        />
      </button>

      {open && (
        <div
          className={`absolute mt-2 w-[calc(100vw-2rem)] max-w-[300px] bg-white text-navy rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.28)] ring-1 ring-slate-200 z-50 overflow-hidden ${
            mobile ? 'left-0' : 'right-0'
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-navy via-indigo-950 to-brand text-white flex items-center gap-2">
            <Navigation className="w-4 h-4 text-gold-light shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-extrabold leading-tight">{as.title}</p>
              <p className="text-[10px] text-slate-300 truncate">{t.selectCitySub}</p>
            </div>
          </div>

          <div className="p-3.5 space-y-3.5 max-h-[65vh] overflow-y-auto">
            {/* Indore Mohalla / Area Chips */}
            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                {as.indoreAreasLabel}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {INDORE_AREAS.map((area) => {
                  const isActive = isIndore && selectedArea?.id === area.id;
                  return (
                    <button
                      type="button"
                      key={area.id}
                      onClick={() => {
                        selectArea(area);
                        setOpen(false);
                      }}
                      className={`flex items-center justify-between gap-1 px-2.5 py-2 rounded-xl border text-[11px] font-bold transition tap-scale ${
                        isActive
                          ? 'bg-brand-soft border-brand text-brand shadow-sm'
                          : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:border-brand/40 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">{language === 'hi' ? area.nameHi : area.name}</span>
                      {isActive && <Check className="w-3 h-3 stroke-[3px] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Other MP Cities */}
            <div className="pt-2.5 border-t border-slate-100">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                {as.quickCitiesLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickCities.map((city) => {
                  const isActive = selectedCity.id === city.id && (city.id !== 'indore' || selectedArea?.id === 'all');
                  return (
                    <button
                      type="button"
                      key={city.id}
                      onClick={() => {
                        selectCity(city);
                        setOpen(false);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold border transition tap-scale ${
                        isActive
                          ? 'bg-navy text-white border-navy'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-brand/50'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      <span>{language === 'hi' ? city.shortHi : city.short}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
