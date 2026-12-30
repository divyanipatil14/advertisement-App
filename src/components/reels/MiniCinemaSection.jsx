import React, { useMemo, useState } from 'react';
import { Film, Play, Coins, BadgeCheck, Eye, Clock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MP_REGIONS, MINI_CINEMA_VIDEOS } from '../../data/miniCinemaData';

export default function MiniCinemaSection() {
  const { language, t, setActiveCinemaVideo, watchedCinemaIds } = useApp();
  const mc = t.miniCinema;

  const [selectedRegion, setSelectedRegion] = useState('all');

  const filteredVideos = useMemo(() => {
    if (selectedRegion === 'all') return MINI_CINEMA_VIDEOS;
    return MINI_CINEMA_VIDEOS.filter((v) => v.region === selectedRegion);
  }, [selectedRegion]);

  const regionLabel = (regionId) => {
    const found = MP_REGIONS.find((r) => r.id === regionId);
    if (!found) return regionId;
    return language === 'hi' ? found.labelHi : found.label;
  };

  return (
    <div className="px-4 lg:px-0 pb-6 space-y-5 animate-fade-in">
      {/* Mini-Cinema Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-indigo-950 to-brand p-4 sm:p-6 text-white shadow-lg">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gold/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-brand-light/25 blur-2xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-extrabold uppercase tracking-wide mb-2">
              <Film className="w-3 h-3" />
              {mc.badge} • 16:9
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold leading-tight">{mc.title}</h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-2xl leading-relaxed">
              {mc.subtitle}
            </p>
          </div>
          <div className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-extrabold text-gold-light self-start sm:self-center">
            <Coins className="w-4 h-4" />
            <span>+15 to +25 XP</span>
          </div>
        </div>
      </div>

      {/* Regional Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {MP_REGIONS.map((region) => {
          const isActive = selectedRegion === region.id;
          return (
            <button
              type="button"
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition tap-scale ${
                isActive
                  ? 'bg-brand text-white border-brand shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
              }`}
            >
              {language === 'hi' ? region.labelHi : region.label}
            </button>
          );
        })}
      </div>

      {/* Widescreen 16:9 Video Cards Grid */}
      {filteredVideos.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 py-14 text-center">
          <Film className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-500">{mc.empty}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredVideos.map((video) => {
            const isWatched = watchedCinemaIds.includes(video.id);
            return (
              <div
                key={video.id}
                onClick={() => setActiveCinemaVideo(video)}
                className="group cursor-pointer rounded-3xl bg-white border border-slate-200/80 shadow-card hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col min-w-0"
              >
                {/* 16:9 Widescreen Thumbnail */}
                <div className="relative aspect-video w-full bg-navy overflow-hidden">
                  <img
                    src={video.image}
                    alt={language === 'hi' ? video.titleHi : video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-navy/35" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2">
                    {video.isSponsored ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold text-navy text-[9.5px] font-extrabold shadow max-w-[70%] truncate">
                        <BadgeCheck className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {mc.sponsoredBy} {video.sponsorBrand}
                        </span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-navy/70 backdrop-blur-sm border border-white/20 text-white text-[9.5px] font-bold">
                        {regionLabel(video.region)}
                      </span>
                    )}

                    <span
                      className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-extrabold shadow ${
                        isWatched
                          ? 'bg-emerald-500 text-white'
                          : 'bg-brand text-white'
                      }`}
                    >
                      {isWatched ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          XP ✓
                        </>
                      ) : (
                        <>
                          <Coins className="w-3 h-3 text-gold-light" />
                          +{video.xpReward} XP
                        </>
                      )}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-navy group-hover:bg-brand group-hover:text-white flex items-center justify-center shadow-xl transition-all duration-200 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Duration & Region */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10.5px] font-bold text-white">
                    <span className="px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm">
                      {language === 'hi' ? video.genreHi : video.genre}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-sm font-mono">
                      <Clock className="w-3 h-3 text-gold-light" />
                      {video.duration}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-brand mb-1">
                      <span>{regionLabel(video.region)}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 truncate">{video.creator}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-navy leading-snug line-clamp-2 group-hover:text-brand transition-colors">
                      {language === 'hi' ? video.titleHi : video.title}
                    </h3>
                    <p className="text-[11.5px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {language === 'hi' ? video.descHi : video.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      {video.views} {mc.views}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold ${
                        isWatched
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-brand-soft text-brand'
                      }`}
                    >
                      {isWatched ? mc.claimedBtn : `${mc.watchBtn} (+${video.xpReward} XP)`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
