import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronUp, ChevronDown, Plus, Clapperboard, Film } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ReelCategoryBar from '../components/reels/ReelCategoryBar';
import ReelCard from '../components/reels/ReelCard';
import ReelsSidebarPanel from '../components/reels/ReelsSidebarPanel';
import MiniCinemaSection from '../components/reels/MiniCinemaSection';

export default function ReelsScreen() {
  const { t, reelsList, setShowUploadReelModal } = useApp();
  const rp = t.reelsPage;
  const mc = t.miniCinema;

  const [videoMode, setVideoMode] = useState('reels'); // 'reels' | 'cinema'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const mobileFeedRef = useRef(null);

  const filteredReels = useMemo(() => {
    if (selectedCategory === 'all') return reelsList;
    return reelsList.filter(
      (reel) => reel.category === selectedCategory || (reel.tags && reel.tags.includes(selectedCategory))
    );
  }, [reelsList, selectedCategory]);

  // Reset active index cleanly when filter changes or a new reel is uploaded
  useEffect(() => {
    setActiveIndex(0);
    if (mobileFeedRef.current) {
      mobileFeedRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedCategory, reelsList.length]);

  const handleMobileScroll = () => {
    const el = mobileFeedRef.current;
    if (!el || el.clientHeight === 0) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx !== activeIndex && idx >= 0 && idx < filteredReels.length) {
      setActiveIndex(idx);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredReels.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1 < filteredReels.length ? prev + 1 : 0));
  };

  const activeReel = filteredReels[activeIndex] || filteredReels[0];

  return (
    <div className="animate-fade-in w-full max-w-7xl mx-auto lg:px-6 xl:px-8 lg:py-5">
      {/* Sub-tab Switcher: Short Reels (15s) vs Malwa Mini-Cinema (2–10 min) */}
      <div className="px-4 lg:px-0 pt-3 lg:pt-0 pb-2">
        <div className="inline-flex w-full sm:w-auto p-1 rounded-2xl bg-slate-200/75 border border-slate-200">
          <button
            type="button"
            onClick={() => setVideoMode('reels')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition tap-scale ${
              videoMode === 'reels'
                ? 'bg-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-navy'
            }`}
          >
            <Clapperboard className="w-3.5 h-3.5" />
            <span>{mc.reelsTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setVideoMode('cinema')}
            className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition tap-scale ${
              videoMode === 'cinema'
                ? 'bg-gradient-to-r from-brand to-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-brand'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>{mc.cinemaTab}</span>
          </button>
        </div>
      </div>

      {videoMode === 'cinema' ? (
        <MiniCinemaSection />
      ) : (
        <>
          {/* Category Filter Pills (Top) */}
          <ReelCategoryBar selected={selectedCategory} onSelect={setSelectedCategory} />

      {filteredReels.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-brand-soft text-brand flex items-center justify-center mb-3">
            <Clapperboard className="w-8 h-8" />
          </div>
          <p className="text-sm font-bold text-slate-600">{rp.noReelsFound}</p>
        </div>
      ) : (
        <>
          {/* MOBILE: Full-height Vertical Scroll-Snap Feed */}
          <div
            ref={mobileFeedRef}
            onScroll={handleMobileScroll}
            className="lg:hidden h-[calc(100vh-130px)] overflow-y-auto snap-y snap-mandatory no-scrollbar bg-navy"
          >
            {filteredReels.map((reel, idx) => (
              <div
                key={reel.id}
                className="h-[calc(100vh-130px)] w-full snap-start shrink-0 relative"
              >
                <ReelCard
                  reel={reel}
                  isActive={idx === activeIndex}
                  isMuted={isMuted}
                  onToggleMute={() => setIsMuted((m) => !m)}
                />
              </div>
            ))}
          </div>

          {/* DESKTOP: Clean 2-Column Layout (Centered 9:16 Player + Right Side Panel) */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_370px] gap-6 xl:gap-8 items-start">
            {/* Left / Center Stage: 9:16 Video Player + Prev/Next Controls */}
            <div className="flex items-center justify-center gap-5 py-1">
              {/* Vertical 9:16 Reel Card */}
              <div className="relative w-full max-w-[390px] xl:max-w-[410px] aspect-[9/16] max-h-[calc(100vh-170px)] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/70 bg-navy">
                {activeReel && (
                  <ReelCard
                    key={activeReel.id}
                    reel={activeReel}
                    isActive
                    isMuted={isMuted}
                    onToggleMute={() => setIsMuted((m) => !m)}
                  />
                )}
              </div>

              {/* Vertical Prev / Next Navigation Buttons */}
              <div className="flex flex-col items-center gap-3 shrink-0">
                <button
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-navy hover:bg-brand hover:text-white hover:border-brand shadow-card flex items-center justify-center transition-all tap-scale"
                  aria-label={rp.previousReel}
                  title={rp.previousReel}
                >
                  <ChevronUp className="w-6 h-6" />
                </button>

                <span className="text-[11px] font-extrabold text-slate-500 tabular-nums">
                  {activeIndex + 1} / {filteredReels.length}
                </span>

                <button
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full bg-white border border-slate-200 text-navy hover:bg-brand hover:text-white hover:border-brand shadow-card flex items-center justify-center transition-all tap-scale"
                  aria-label={rp.nextReel}
                  title={rp.nextReel}
                >
                  <ChevronDown className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Right Column: Quick Upload + Up Next / Trending Reels */}
            <ReelsSidebarPanel
              reels={filteredReels}
              activeIndex={activeIndex}
              onSelectIndex={setActiveIndex}
            />
          </div>
        </>
      )}

      {/* Floating + Upload Button (Mobile primary, Desktop subtle shortcut) */}
          <button
            onClick={() => setShowUploadReelModal(true)}
            className="fixed bottom-[76px] right-4 sm:right-[calc(50%-208px)] lg:bottom-7 lg:right-7 z-30 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-brand to-indigo-600 text-white text-xs font-extrabold shadow-glow-purple hover:brightness-110 transition-all tap-scale ring-2 ring-white/30"
            aria-label={rp.uploadReelTitle}
          >
            <Plus className="w-4 h-4 stroke-[3px]" />
            <span>{rp.upload}</span>
          </button>
        </>
      )}
    </div>
  );
}
