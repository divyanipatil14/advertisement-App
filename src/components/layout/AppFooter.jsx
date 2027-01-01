import React from 'react';
import { ShieldCheck, Lock, ShieldAlert, HeartHandshake } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AppFooter() {
  const { t } = useApp();
  const up = t.upgrade;

  const badges = [
    { icon: Lock, label: up.footerSecure, cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { icon: ShieldCheck, label: up.footerKyc, cls: 'text-brand bg-brand-soft border-violet-200' },
    { icon: ShieldAlert, label: up.footerGuard, cls: 'text-amber-800 bg-gold-soft border-amber-200' },
    { icon: HeartHandshake, label: up.footerNoBetting, cls: 'text-navy bg-slate-100 border-slate-200' },
  ];

  return (
    <footer className="mt-4 border-t border-slate-200/90 bg-white px-4 lg:px-6 xl:px-8 py-4 pb-24 lg:pb-4">
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <p className="text-xs font-extrabold text-navy">
            Ad<span className="text-brand">Mitra</span>
            <span className="mx-1.5 text-slate-300">•</span>
            <span className="font-semibold text-slate-600">{up.footerRights}</span>
          </p>
          <p className="text-[10.5px] text-slate-400 font-medium mt-0.5">
            Secured prototype • Madhya Pradesh Launch Edition
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5">
          {badges.map(({ icon: Icon, label, cls }) => (
            <span
              key={label}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-extrabold ${cls}`}
            >
              <Icon className="w-3 h-3 shrink-0" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
