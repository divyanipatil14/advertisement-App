import React from 'react';
import {
  CheckSquare,
  Clapperboard,
  Trophy,
  QrCode,
  Coins,
  IndianRupee,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WALLET_DAILY_MISSIONS } from '../../data/walletData';
import SectionHeader from '../common/SectionHeader';

const ICON_MAP = {
  Clapperboard,
  Trophy,
  QrCode,
};

export default function DailyMissionsList() {
  const {
    language,
    t,
    setActiveTab,
    setActiveQuizId,
    claimedReelXpIds,
    completedDailyTaskIds,
    claimDailyTask,
  } = useApp();

  const wp = t.walletPage;

  const getTaskState = (task) => {
    const isClaimed = completedDailyTaskIds.includes(task.id);
    if (isClaimed) return { progress: 100, ready: false, claimed: true, countLabel: '1/1' };
    if (task.id === 'wm-reel' && claimedReelXpIds.length > 0) {
      return { progress: 100, ready: true, claimed: false, countLabel: '1/1' };
    }
    return { progress: 0, ready: false, claimed: false, countLabel: '0/1' };
  };

  const handleAction = (task, state) => {
    if (state.claimed) return;
    if (state.ready) {
      claimDailyTask(task);
      return;
    }
    if (task.actionQuiz) {
      setActiveQuizId(task.actionQuiz);
    } else if (task.actionTab) {
      setActiveTab(task.actionTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="mt-6 lg:mt-8">
      <SectionHeader
        icon={CheckSquare}
        iconClass="bg-brand-soft text-brand"
        title={wp.missionsTitle}
        subtitle={wp.missionsSub}
      />

      <div className="px-4 lg:px-0 grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
        {WALLET_DAILY_MISSIONS.map((task) => {
          const Icon = ICON_MAP[task.icon] || CheckSquare;
          const state = getTaskState(task);
          const isCash = task.rewardType === 'cash';

          return (
            <div
              key={task.id}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-4 flex flex-col justify-between gap-3.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${task.accentBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <span
                    className={`inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                      isCash
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-gold-soft text-gold-dark border border-amber-200'
                    }`}
                  >
                    {isCash ? (
                      <>
                        <span>+</span>
                        <IndianRupee className="w-3 h-3 -mx-0.5" />
                        <span>{task.rewardValue}</span>
                      </>
                    ) : (
                      <>
                        <Coins className="w-3 h-3" />
                        <span>{task.rewardLabel}</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="text-sm font-extrabold text-navy leading-snug">
                  {language === 'hi' ? task.titleHi : task.title}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5 leading-snug">
                  {language === 'hi' ? task.subtitleHi : task.subtitle}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10.5px] font-bold text-slate-500 mb-1">
                  <span>Progress</span>
                  <span className={state.claimed ? 'text-emerald-600' : 'text-navy'}>
                    {state.countLabel}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-3">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      state.claimed || state.ready
                        ? 'bg-emerald-500'
                        : 'bg-gradient-to-r from-brand to-gold'
                    }`}
                    style={{ width: `${state.progress}%` }}
                  />
                </div>

                <button
                  onClick={() => handleAction(task, state)}
                  disabled={state.claimed}
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-extrabold transition tap-scale ${
                    state.claimed
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                      : state.ready
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                        : 'bg-navy text-white hover:bg-brand'
                  }`}
                >
                  {state.claimed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {wp.claimedBtn}
                    </>
                  ) : state.ready ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {wp.claimBtn} {task.rewardLabel}
                    </>
                  ) : (
                    <>
                      <span>{wp.goBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
