import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function SectionHeader({ icon: Icon, iconClass = 'text-brand bg-brand-soft', title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex items-end justify-between gap-3 px-4 lg:px-0 mb-3 lg:mb-4">
      <div className="flex items-center gap-2.5 min-w-0">
        {Icon && (
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${iconClass}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
        <div className="min-w-0">
          <h2 className="text-[15.5px] font-extrabold text-navy tracking-tight leading-snug truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] text-slate-500 font-medium leading-tight truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actionLabel && (
        <button
          onClick={onAction}
          className="text-xs font-bold text-brand hover:text-brand-dark flex items-center gap-0.5 shrink-0 py-1 pl-2 transition tap-scale"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
