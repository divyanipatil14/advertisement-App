import React, { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PERFORMANCE_7_DAYS } from '../../data/advertiserData';

export default function PerformanceChart() {
  const { language, t } = useApp();
  const ch = t.advertiserPage.chart;
  const [hoveredDay, setHoveredDay] = useState(4); // Default highlight Friday peak

  const maxViews = Math.max(...PERFORMANCE_7_DAYS.map((d) => d.views));
  const activePoint = PERFORMANCE_7_DAYS[hoveredDay];
  const avgCtr = '6.7%';

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-card p-4 sm:p-5 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[15px] font-extrabold text-navy leading-tight">{ch.title}</h3>
            <p className="text-[11px] text-slate-500 font-medium mt-0.5">{ch.subtitle}</p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>
            {ch.ctrLabel}: {avgCtr}
          </span>
        </div>
      </div>

      {/* Interactive Highlight Readout */}
      {activePoint && (
        <div className="mb-4 px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs gap-2">
          <span className="font-extrabold text-navy">
            {language === 'hi' ? activePoint.dayHi : activePoint.day}
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold text-slate-700 tabular-nums">
              <span className="w-2.5 h-2.5 rounded-sm bg-brand inline-block" />
              {activePoint.views.toLocaleString('en-IN')} {ch.views}
            </span>
            <span className="flex items-center gap-1.5 font-bold text-slate-700 tabular-nums">
              <span className="w-2.5 h-2.5 rounded-sm bg-gold inline-block" />
              {activePoint.clicks.toLocaleString('en-IN')} {ch.clicks}
            </span>
          </div>
        </div>
      )}

      {/* Dual Bar Chart */}
      <div className="h-44 sm:h-48 flex items-end justify-between gap-2 sm:gap-3 pt-4 border-b border-slate-200">
        {PERFORMANCE_7_DAYS.map((d, idx) => {
          const viewsHeight = Math.round((d.views / maxViews) * 100);
          // Scale clicks visually so daily click rhythm is clear alongside views
          const clicksHeight = Math.max(12, Math.round((d.clicks / 260) * 65));
          const isSelected = idx === hoveredDay;

          return (
            <button
              key={d.day}
              type="button"
              onMouseEnter={() => setHoveredDay(idx)}
              onClick={() => setHoveredDay(idx)}
              className="flex-1 h-full flex flex-col items-center justify-end gap-1 group focus:outline-none"
            >
              <div className="w-full h-full flex items-end justify-center gap-1 sm:gap-1.5 px-0.5">
                {/* Verified Views Bar */}
                <div
                  className={`w-3 sm:w-4 rounded-t-lg transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-t from-brand to-indigo-400 shadow-glow-purple'
                      : 'bg-brand/40 group-hover:bg-brand/75'
                  }`}
                  style={{ height: `${viewsHeight}%` }}
                />
                {/* Clicks Bar */}
                <div
                  className={`w-2.5 sm:w-3 rounded-t-lg transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-t from-amber-500 to-gold-light shadow-glow-gold'
                      : 'bg-gold/55 group-hover:bg-gold/90'
                  }`}
                  style={{ height: `${clicksHeight}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* X-Axis Labels */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 mt-2">
        {PERFORMANCE_7_DAYS.map((d, idx) => (
          <span
            key={d.day}
            className={`flex-1 text-center text-[10.5px] font-bold ${
              idx === hoveredDay ? 'text-brand' : 'text-slate-400'
            }`}
          >
            {language === 'hi' ? d.dayHi : d.day}
          </span>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-5 text-[11px] font-bold text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-brand inline-block" />
          {ch.views}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-gold inline-block" />
          {ch.clicks}
        </span>
      </div>
    </div>
  );
}
