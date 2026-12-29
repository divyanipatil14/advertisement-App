import React from 'react';
import { Flag, CheckCircle2, Trash2, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ContentModeration({ items, onKeep, onRemove }) {
  const { t } = useApp();
  const m = t.adminPage.moderation;

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/80 py-14 text-center">
        <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
        <p className="text-sm font-bold text-slate-600">{m.empty}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden flex flex-col justify-between"
        >
          {/* Preview */}
          <div className="relative h-44 bg-navy">
            {item.image ? (
              <img src={item.image} alt={item.creator} className="w-full h-full object-cover opacity-90" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-rose-950 via-navy to-slate-900 p-4 flex items-center justify-center text-center">
                <p className="text-xs font-bold text-rose-100 leading-relaxed">{item.snippet}</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/35" />

            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-extrabold">
              {item.type}
            </span>
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold shadow">
              <Flag className="w-3 h-3" />
              {item.reports} {m.reports}
            </span>

            <div className="absolute bottom-2.5 inset-x-3 text-white">
              <p className="text-xs font-extrabold">{item.creator}</p>
              <p className="text-[11px] text-rose-200 font-medium line-clamp-1 mt-0.5">
                {item.reason}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="p-3 flex gap-2">
            <button
              onClick={() => onKeep(item)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold transition tap-scale"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {m.keep}
            </button>
            <button
              onClick={() => onRemove(item)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition tap-scale"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {m.remove}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
