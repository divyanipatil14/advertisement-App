import React from 'react';
import { CheckCircle2, Coins, IndianRupee, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const styles = {
    success: 'bg-navy text-white border-emerald-500/40',
    cash: 'bg-emerald-700 text-white border-emerald-400/50',
    xp: 'bg-navy text-gold-light border-gold/40',
    info: 'bg-navy text-white border-brand/40',
  };

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    cash: <IndianRupee className="w-4 h-4 text-emerald-200 shrink-0" />,
    xp: <Coins className="w-4 h-4 text-gold shrink-0" />,
    info: <Info className="w-4 h-4 text-brand-light shrink-0" />,
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-1/2 lg:left-[calc(50%+8rem)] -translate-x-1/2 z-50 w-full max-w-md px-4 flex justify-center pointer-events-none">
      <div
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-2xl border text-xs font-bold animate-fade-in ${
          styles[toast.type] || styles.info
        }`}
      >
        {icons[toast.type] || icons.info}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
