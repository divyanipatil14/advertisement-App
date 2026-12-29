import React, { useEffect, useState } from 'react';
import { X, Sparkles, Coins, IndianRupee, CheckCircle2, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MissionModal() {
  const { language, t, activeMission, setActiveMission, completeMission } = useApp();
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!activeMission) {
      setProgress(0);
      setReady(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setReady(true);
          return 100;
        }
        return prev + 10;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [activeMission]);

  if (!activeMission) return null;

  const isCash = activeMission.rewardType === 'cash';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-[2px]">
      <div className="fixed inset-0" onClick={() => setActiveMission(null)} />
      <div className="relative z-10 w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
        {/* Banner Top */}
        <div className={`bg-gradient-to-br ${activeMission.gradient} p-5 text-white relative`}>
          <button
            onClick={() => setActiveMission(null)}
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
            aria-label={t.close}
          >
            <X className="w-4 h-4" />
          </button>

          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wide">
            <Sparkles className="w-3 h-3" />
            {activeMission.brand}
          </span>
          <h3 className="text-lg font-extrabold mt-2.5 pr-6 leading-snug">
            {language === 'hi' ? activeMission.titleHi : activeMission.title}
          </h3>
        </div>

        {/* Interactive Progress Simulation */}
        <div className="p-5 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-3 relative">
            {ready ? (
              <CheckCircle2 className="w-9 h-9 text-emerald-500 animate-fade-in" />
            ) : (
              <Play className="w-7 h-7 text-brand fill-brand ml-0.5 animate-pulse" />
            )}
          </div>

          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-soft text-gold-dark text-xs font-extrabold mb-3">
            {isCash ? (
              <>
                <span>+</span>
                <IndianRupee className="w-3.5 h-3.5 -mx-0.5" />
                <span>{activeMission.rewardValue}</span>
              </>
            ) : (
              <>
                <Coins className="w-3.5 h-3.5" />
                <span>{activeMission.rewardLabel}</span>
              </>
            )}
          </div>

          <p className="text-xs font-semibold text-slate-500 mb-3">
            {ready
              ? language === 'hi'
                ? 'बढ़िया! आपका रिवॉर्ड तैयार है।'
                : 'Awesome! Your reward is ready to claim.'
              : `${t.simulatingAd} ${progress}%`}
          </p>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden mb-5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand to-emerald-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            onClick={() => completeMission(activeMission)}
            disabled={!ready}
            className={`w-full py-3 rounded-2xl text-sm font-extrabold transition tap-scale ${
              ready
                ? 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-glow-purple'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {ready ? `${t.claimReward} ${activeMission.rewardLabel}` : t.simulatingAd}
          </button>
        </div>
      </div>
    </div>
  );
}
