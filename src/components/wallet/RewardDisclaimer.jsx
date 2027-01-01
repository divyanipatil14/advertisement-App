import React, { useState } from 'react';
import { ShieldAlert, ChevronDown, ChevronUp, Coins, IndianRupee } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RewardDisclaimer() {
  const { t } = useApp();
  const wp = t.walletPage;
  const up = t.upgrade;
  const [open, setOpen] = useState(false);

  return (
    <section className="px-4 lg:px-0 mt-5 mb-1">
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-card overflow-hidden">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition"
          aria-expanded={open}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-extrabold text-navy block truncate">
                {up.rulesTitle}
              </span>
              <span className="text-[10.5px] text-slate-500 font-medium block truncate">
                {up.rulesSub}
              </span>
            </div>
          </div>
          {open ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {open && (
          <div className="px-4 sm:px-5 pb-4 pt-1 space-y-3 animate-fade-in border-t border-slate-100">
            {/* Formula Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <div className="rounded-2xl bg-amber-50 border border-amber-200/80 p-3 flex items-start gap-2.5">
                <Coins className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-gold text-navy text-[9.5px] font-extrabold mb-1">
                    {up.rulesCoinBadge}
                  </span>
                  <p className="text-[11px] font-semibold text-slate-700 leading-snug">
                    {up.rulesCoinRow}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 p-3 flex items-start gap-2.5">
                <IndianRupee className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9.5px] font-extrabold mb-1">
                    {up.rulesCashBadge}
                  </span>
                  <p className="text-[11px] font-semibold text-slate-700 leading-snug">
                    {up.rulesCashRow}
                  </p>
                </div>
              </div>
            </div>

            <ul className="px-4 space-y-1 text-[11px] text-slate-600 leading-relaxed list-disc">
              {wp.disclaimerBody.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
