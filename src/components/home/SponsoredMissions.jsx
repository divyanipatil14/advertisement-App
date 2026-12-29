import React from 'react';
import { Megaphone, Play, ArrowUpRight, Clock, CheckCircle2, Coins, IndianRupee } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SPONSORED_MISSIONS } from '../../data/mockData';
import SectionHeader from '../common/SectionHeader';

export default function SponsoredMissions() {
  const { language, t, completedMissions, setActiveMission, showToast } = useApp();

  return (
    <section className="mt-6">
      <SectionHeader
        icon={Megaphone}
        iconClass="bg-brand-soft text-brand"
        title={t.sponsoredMissions}
        subtitle={t.sponsoredSub}
        actionLabel={t.seeAll}
        onAction={() =>
          showToast(
            language === 'hi'
              ? 'आज के 4 नए मिशन उपलब्ध हैं!'
              : '4 sponsored missions available today!',
            'info'
          )
        }
      />

      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory lg:grid lg:grid-cols-2 xl:grid-cols-4 lg:overflow-visible lg:px-0 lg:gap-4">
        {SPONSORED_MISSIONS.map((mission) => {
          const isDone = completedMissions.includes(mission.id);
          const isCash = mission.rewardType === 'cash';

          return (
            <div
              key={mission.id}
              className={`snap-start shrink-0 w-[248px] lg:w-auto rounded-2xl p-4 text-white bg-gradient-to-br ${mission.gradient} shadow-card relative overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5`}
            >
              {/* Soft orb highlight */}
              <div className="pointer-events-none absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/15 blur-xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold tracking-wide uppercase">
                    {mission.brand}
                  </span>

                  {/* Reward Badge */}
                  <span
                    className={`inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shadow-sm ${
                      isCash ? 'bg-emerald-400 text-navy' : 'bg-gold text-navy'
                    }`}
                  >
                    {isCash ? (
                      <>
                        <span>+</span>
                        <IndianRupee className="w-3 h-3 stroke-[2.5px] -mx-0.5" />
                        <span>{mission.rewardValue}</span>
                      </>
                    ) : (
                      <>
                        <Coins className="w-3 h-3 stroke-[2.5px]" />
                        <span>{mission.rewardLabel}</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="text-[14px] font-extrabold leading-snug line-clamp-2 min-h-[38px]">
                  {language === 'hi' ? mission.titleHi : mission.title}
                </h3>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-[11px] font-medium text-white/85">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{mission.duration}</span>
                </div>

                <button
                  onClick={() => !isDone && setActiveMission(mission)}
                  disabled={isDone}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition tap-scale shadow-sm ${
                    isDone
                      ? 'bg-emerald-500/30 text-white border border-white/30 cursor-default'
                      : 'bg-white text-navy hover:bg-gold-soft'
                  }`}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                      {t.completed}
                    </>
                  ) : mission.type === 'watch' ? (
                    <>
                      <Play className="w-3.5 h-3.5 fill-navy" />
                      {t.watchNow}
                    </>
                  ) : (
                    <>
                      {t.startNow}
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5px]" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
