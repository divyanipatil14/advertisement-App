import React, { useState } from 'react';
import { MessageSquare, Grid3X3, TicketPercent, Settings, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProfileHeaderCard from '../components/profile/ProfileHeaderCard';
import CommunityGroups from '../components/profile/CommunityGroups';
import CommunityFeed from '../components/profile/CommunityFeed';
import MyPostsGrid from '../components/profile/MyPostsGrid';
import MyCouponsPanel from '../components/profile/MyCouponsPanel';
import SettingsSafetyPanel from '../components/profile/SettingsSafetyPanel';

const SUB_TABS = [
  { id: 'feed', key: 'feed', icon: MessageSquare },
  { id: 'posts', key: 'posts', icon: Grid3X3 },
  { id: 'coupons', key: 'coupons', icon: TicketPercent },
  { id: 'settings', key: 'settings', icon: Settings },
];

export default function ProfileScreen() {
  const { t } = useApp();
  const pp = t.profilePage;
  const [subTab, setSubTab] = useState('feed');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const renderSubTab = () => {
    switch (subTab) {
      case 'posts':
        return <MyPostsGrid />;
      case 'coupons':
        return <MyCouponsPanel />;
      case 'settings':
        return <SettingsSafetyPanel />;
      default:
        return (
          <CommunityFeed
            selectedGroup={selectedGroup}
            onSelectGroup={setSelectedGroup}
          />
        );
    }
  };

  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full px-4 lg:px-6 xl:px-8 pt-4 lg:py-6 mb-4">
      <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] xl:grid-cols-[380px_1fr] gap-5 xl:gap-6 items-start">
        {/* LEFT COLUMN (Desktop Sticky): Profile Card + Groups + Safety Card */}
        <div className="space-y-4 lg:sticky lg:top-20">
          <ProfileHeaderCard />

          {/* Desktop-only Vertical Community Groups */}
          <div className="hidden lg:block">
            <CommunityGroups
              selected={selectedGroup}
              onSelect={(grp) => {
                setSelectedGroup(grp);
                setSubTab('feed');
              }}
              layout="vertical"
            />
          </div>

          {/* Desktop-only Quick Safety Card */}
          <button
            onClick={() => setSubTab('settings')}
            className="hidden lg:flex w-full text-left rounded-3xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200/80 p-4 items-center gap-3 hover:border-emerald-400 transition tap-scale"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-navy">{pp.quickSafetyTitle}</p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{pp.quickSafetySub}</p>
            </div>
          </button>
        </div>

        {/* RIGHT COLUMN: Sub-Tabs Bar + Active View */}
        <div className="min-w-0 space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 bg-white/80 lg:bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-card">
            {SUB_TABS.map(({ id, key, icon: Icon }) => {
              const isActive = subTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setSubTab(id)}
                  className={`shrink-0 flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition tap-scale whitespace-nowrap ${
                    isActive
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-light' : 'text-slate-400'}`} />
                  <span>{pp.tabs[key]}</span>
                </button>
              );
            })}
          </div>

          <div className="animate-fade-in">{renderSubTab()}</div>
        </div>
      </div>
    </div>
  );
}
