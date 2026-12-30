import React from 'react';
import WelcomeBanner from '../components/home/WelcomeBanner';
import OpinionBattleCard from '../components/home/OpinionBattleCard';
import SponsoredMissions from '../components/home/SponsoredMissions';
import QuickPlayGames from '../components/home/QuickPlayGames';
import TrendingReels from '../components/home/TrendingReels';
import LocalShopOffers from '../components/home/LocalShopOffers';

export default function HomeScreen() {
  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full lg:px-6 xl:px-8 lg:py-6">
      <WelcomeBanner />
      <OpinionBattleCard />
      <SponsoredMissions />
      <QuickPlayGames />
      <TrendingReels />
      <LocalShopOffers />
    </div>
  );
}
