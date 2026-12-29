import React from 'react';
import { Clapperboard, Play, Eye, Coins } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TRENDING_REELS } from '../../data/mockData';
import SectionHeader from '../common/SectionHeader';

export default function TrendingReels() {
  const { language, t, setActiveTab } = useApp();

  return (
    <section className="mt-6">
      <SectionHeader
        icon={Clapperboard}
        iconClass="bg-fuchsia-100 text-fuchsia-700"
        title={t.trendingReels}
        subtitle={t.trendingReelsSub}
        actionLabel={t.seeAll}
        onAction={() => setActiveTab('reels')}
      />

      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:gap-4">
        {TRENDING_REELS.map((reel) => (
          <button
            key={reel.id}
            onClick={() => setActiveTab('reels')}
            className="group relative snap-start shrink-0 w-[144px] h-[228px] lg:w-full lg:h-[290px] xl:h-[320px] rounded-2xl overflow-hidden shadow-card hover:shadow-lg transition-all duration-200 tap-scale text-left bg-navy"
          >
            <img
              src={reel.image}
              alt={reel.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            {/* Dark vignette overlay for crisp text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/20 to-navy/35" />

            {/* Top badges: XP & Duration */}
            <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1">
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gold text-navy text-[9.5px] font-extrabold shadow">
                <Coins className="w-2.5 h-2.5" />
                {reel.xpBonus}
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-black/55 backdrop-blur-sm text-white text-[9.5px] font-bold">
                {reel.duration}
              </span>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:bg-brand/90 transition-all duration-200">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
            </div>

            {/* Bottom info: Title, Creator Handle & Views */}
            <div className="absolute bottom-0 inset-x-0 p-2.5 text-white">
              <p className="text-[12px] font-extrabold leading-tight line-clamp-2 drop-shadow-sm">
                {language === 'hi' ? reel.titleHi : reel.title}
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-1 text-[10px] text-slate-200 font-semibold">
                <span className="truncate">{reel.creator}</span>
                <span className="inline-flex items-center gap-0.5 shrink-0 text-white/90">
                  <Eye className="w-2.5 h-2.5" />
                  {reel.views}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
