import React, { useState } from 'react';
import { Briefcase, Plus, ArrowLeft, Layers, Printer, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AdvertiserKpis from '../components/advertiser/AdvertiserKpis';
import PerformanceChart from '../components/advertiser/PerformanceChart';
import QrOfferManager from '../components/advertiser/QrOfferManager';
import CampaignsList from '../components/advertiser/CampaignsList';
import AdMarketplaceSection from '../components/advertiser/AdMarketplaceSection';
import LocalVendorsSection from '../components/advertiser/LocalVendorsSection';

export default function AdvertiserScreen() {
  const { t, setActiveTab, setShowCreateCampaignModal } = useApp();
  const ap = t.advertiserPage;
  const mpTabs = t.marketplace.tabs;
  const [sectionView, setSectionView] = useState('all'); // 'all' | 'marketplace' | 'vendors' | 'dashboard'

  const showDashboard = sectionView === 'all' || sectionView === 'dashboard';
  const showMarketplace = sectionView === 'all' || sectionView === 'marketplace';
  const showVendors = sectionView === 'all' || sectionView === 'vendors';

  const tabs = [
    { id: 'all', label: mpTabs.all, icon: null },
    { id: 'marketplace', label: mpTabs.marketplace, icon: Layers },
    { id: 'vendors', label: mpTabs.vendors, icon: Printer },
    { id: 'dashboard', label: mpTabs.dashboard, icon: BarChart3 },
  ];

  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full lg:px-6 xl:px-8 lg:py-6">
      {/* Top Action Header */}
      <div className="px-4 lg:px-0 pt-4 lg:pt-0 pb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand to-indigo-700 text-white flex items-center justify-center shadow-glow-purple shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-navy leading-tight truncate">
                {ap.title}
              </h1>
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-gold-soft text-gold-dark text-[10px] font-extrabold uppercase tracking-wide">
                {ap.badge}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight mt-0.5 truncate">
              {ap.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('home')}
            className="lg:hidden inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-navy text-xs font-bold transition tap-scale"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {ap.switchToUser}
          </button>

          <button
            onClick={() => setShowCreateCampaignModal(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-indigo-600 text-white text-xs sm:text-sm font-extrabold shadow-glow-purple hover:brightness-105 transition tap-scale"
          >
            <Plus className="w-4 h-4 stroke-[3px]" />
            <span>{ap.createAdBtn}</span>
          </button>
        </div>
      </div>

      {/* Section Switcher Pills */}
      <div className="px-4 lg:px-0 pb-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = sectionView === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => setSectionView(id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold border transition tap-scale ${
                  isActive
                    ? 'bg-navy text-white border-navy shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-brand/50 hover:text-brand'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Overview Cards */}
      {showDashboard && <AdvertiserKpis />}

      {/* Module 1: 360° All-in-One Ad Marketplace */}
      {showMarketplace && <AdMarketplaceSection />}

      {/* Module 2: Local Print & Outdoor Vendor Marketplace */}
      {showVendors && <LocalVendorsSection />}

      {/* Chart + Shop QR Manager Grid & Campaigns List */}
      {showDashboard && (
        <>
          <div className="px-4 lg:px-0 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8">
              <PerformanceChart />
            </div>
            <div className="lg:col-span-4">
              <QrOfferManager />
            </div>
          </div>

          <CampaignsList />
        </>
      )}
    </div>
  );
}
