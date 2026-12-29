import React, { useState } from 'react';
import { ShieldAlert, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RewardDisclaimer() {
  const { t } = useApp();
  const wp = t.walletPage;
  const [open, setOpen] = useState(false);

  return (
    <section className="px-4 lg:px-0 mt-6 mb-4">
      <div className="rounded-2xl bg-slate-100/90 border border-slate-200 overflow-hidden">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-200/50 transition"
          aria-expanded={open}
        >
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 text-slate-600 shrink-0" />
            <span className="text-xs font-extrabold text-slate-700 truncate">
              {wp.disclaimerTitle}
            </span>
          </div>
          {open ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {open && (
          <ul className="px-5 pb-3.5 pt-1 space-y-1.5 text-[11px] text-slate-600 leading-relaxed list-disc animate-fade-in">
            {wp.disclaimerBody.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
