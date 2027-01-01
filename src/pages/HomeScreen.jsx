import React from 'react';
import { ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import WelcomeBanner from '../components/home/WelcomeBanner';
import DailyCheckInWidget from '../components/home/DailyCheckInWidget';
import OpinionBattleCard from '../components/home/OpinionBattleCard';
import SponsoredMissions from '../components/home/SponsoredMissions';
import QuickPlayGames from '../components/home/QuickPlayGames';
import TrendingReels from '../components/home/TrendingReels';
import LocalShopOffers from '../components/home/LocalShopOffers';
import RewardDisclaimer from '../components/wallet/RewardDisclaimer';

export default function HomeScreen() {
  const { t, setActiveTab } = useApp();
  const up = t.upgrade;

  return (
    <div className="animate-fade-in w-full lg:px-6 xl:px-8 lg:py-5">
      <WelcomeBanner />
      <DailyCheckInWidget />

      {/* Quick Access to Dedicated Shopping & Creator Zones */}
      <section className="px-4 lg:px-0 mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('shopping')}
          className="group text-left rounded-3xl bg-gradient-to-br from-gold-soft via-amber-50 to-white border border-amber-200 p-4 flex items-center justify-between gap-3 hover:shadow-md transition tap-scale"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-gold to-orange-500 text-navy flex items-center justify-center shadow-glow-gold shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-navy truncate">{up.shoppingZoneTitle}</h3>
              <p className="text-[11px] font-medium text-slate-600 truncate">{up.shoppingZoneSub}</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-700 shrink-0 group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('creator')}
          className="group text-left rounded-3xl bg-gradient-to-br from-brand-soft via-violet-50 to-white border border-violet-200 p-4 flex items-center justify-between gap-3 hover:shadow-md transition tap-scale"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand to-indigo-700 text-white flex items-center justify-center shadow-glow-purple shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-navy truncate">{up.creatorZoneTitle}</h3>
              <p className="text-[11px] font-medium text-slate-600 truncate">{up.creatorZoneSub}</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-brand shrink-0 group-hover:translate-x-1 transition-transform" />
        </button>
      </section>

      <OpinionBattleCard />
      <SponsoredMissions />
      <QuickPlayGames />
      <TrendingReels />
      <LocalShopOffers />
      <RewardDisclaimer />
    </div>
  );
}
