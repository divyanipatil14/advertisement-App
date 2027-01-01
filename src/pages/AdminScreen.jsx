import React, { useState } from 'react';
import {
  ShieldCheck,
  BarChart3,
  ClipboardCheck,
  Users,
  Flag,
  BookOpenCheck,
  ShieldAlert,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AdminKpis from '../components/admin/AdminKpis';
import AdminAnalytics from '../components/admin/AdminAnalytics';
import AdApprovalQueue from '../components/admin/AdApprovalQueue';
import UserManagement from '../components/admin/UserManagement';
import ContentModeration from '../components/admin/ContentModeration';
import WalletLedgerPanel from '../components/admin/WalletLedgerPanel';
import FraudAlertsPanel from '../components/admin/FraudAlertsPanel';
import { FRAUD_GUARD_STATS } from '../data/upgradeData';

const ADMIN_TABS = [
  { id: 'analytics', key: 'analytics', icon: BarChart3 },
  { id: 'approvals', key: 'approvals', icon: ClipboardCheck },
  { id: 'users', key: 'users', icon: Users },
  { id: 'moderation', key: 'moderation', icon: Flag },
  { id: 'ledger', key: 'ledger', icon: BookOpenCheck },
  { id: 'fraud', key: 'fraud', icon: ShieldAlert },
];

export default function AdminScreen() {
  const {
    t,
    setActiveTab,
    adApprovalQueue,
    approveAdRequest,
    rejectAdRequest,
    managedUsers,
    updateManagedUserStatus,
    flaggedContent,
    keepFlaggedItem,
    removeFlaggedItem,
    adminWithdrawals,
    approveAdminWithdrawal,
    holdAdminWithdrawal,
    auditLedger,
    fraudAlerts,
    updateFraudAlert,
  } = useApp();
  const ap = t.adminPage;

  const [subTab, setSubTab] = useState('analytics');

  const openFraudCount = fraudAlerts.filter(
    (a) => a.status === 'Open' || a.status === 'Investigating'
  ).length;
  const pendingWithdrawalsCount = adminWithdrawals.filter((w) => w.status === 'Pending').length;

  const renderActivePanel = () => {
    switch (subTab) {
      case 'approvals':
        return (
          <AdApprovalQueue
            items={adApprovalQueue}
            onApprove={approveAdRequest}
            onReject={rejectAdRequest}
          />
        );
      case 'users':
        return (
          <UserManagement
            users={managedUsers}
            onUpdateStatus={updateManagedUserStatus}
          />
        );
      case 'moderation':
        return (
          <ContentModeration
            items={flaggedContent}
            onKeep={keepFlaggedItem}
            onRemove={removeFlaggedItem}
          />
        );
      case 'ledger':
        return (
          <WalletLedgerPanel
            withdrawals={adminWithdrawals}
            ledger={auditLedger}
            onApproveWithdrawal={approveAdminWithdrawal}
            onHoldWithdrawal={holdAdminWithdrawal}
          />
        );
      case 'fraud':
        return (
          <FraudAlertsPanel
            alerts={fraudAlerts}
            onAction={updateFraudAlert}
          />
        );
      default:
        return (
          <AdminAnalytics
            onJumpTab={setSubTab}
            pendingAdsCount={adApprovalQueue.length}
            pendingWithdrawalsCount={pendingWithdrawalsCount}
            openFraudCount={openFraudCount}
            flaggedCount={flaggedContent.length}
          />
        );
    }
  };

  return (
    <div className="w-full px-4 lg:px-6 xl:px-8 pt-4 lg:py-5 mb-4 space-y-5">
      {/* Header Strip with Role-Based Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy text-emerald-300 text-[10.5px] font-extrabold mb-1.5 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{ap.roleBadge}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight leading-tight">
            {ap.title}
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">{ap.subtitle}</p>
        </div>

        <button
          onClick={() => setActiveTab('home')}
          className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200/80 text-navy text-xs font-extrabold tap-scale"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {ap.switchToUser}
        </button>
      </div>

      {/* Top KPI Cards */}
      <AdminKpis pendingAdsCount={adApprovalQueue.length} openFraudCount={openFraudCount} />

      {/* Fraud Detection Guard Status Panel */}
      <div className="rounded-3xl bg-gradient-to-br from-navy via-slate-900 to-indigo-950 text-white border border-slate-800 shadow-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold leading-tight">
                {t.upgrade.fraudGuardTitle}
              </h2>
              <p className="text-[11px] text-slate-300 truncate">{t.upgrade.fraudGuardSub}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10.5px] font-extrabold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.upgrade.fraudGuardBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {FRAUD_GUARD_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl bg-white/5 border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-2 min-w-0"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-slate-300 leading-snug">
                  {t.nav.home === 'होम' ? stat.labelHi : stat.label}
                </p>
                <p className="text-xl font-extrabold text-white tabular-nums mt-0.5">
                  {stat.value}
                </p>
                <p className="text-[10px] text-slate-400 leading-snug mt-0.5">
                  {t.nav.home === 'होम' ? stat.detailHi : stat.detail}
                </p>
              </div>
              <span
                className={`shrink-0 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold ${
                  stat.tone === 'rose'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                    : stat.tone === 'amber'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                      : 'bg-brand/30 text-violet-200 border border-violet-400/30'
                }`}
              >
                {stat.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Admin Sub-Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-card">
        {ADMIN_TABS.map(({ id, key, icon: Icon }) => {
          const isActive = subTab === id;
          const badge =
            id === 'approvals'
              ? adApprovalQueue.length
              : id === 'fraud'
                ? openFraudCount
                : id === 'moderation'
                  ? flaggedContent.length
                  : id === 'ledger'
                    ? pendingWithdrawalsCount
                    : 0;
          return (
            <button
              key={id}
              onClick={() => setSubTab(id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition tap-scale whitespace-nowrap ${
                isActive
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-gold-light' : 'text-slate-400'}`} />
              <span>{ap.tabs[key]}</span>
              {badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold leading-none ${
                    isActive ? 'bg-gold text-navy' : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Admin Sub-Panel */}
      <div key={subTab} className="animate-page-enter">
        {renderActivePanel()}
      </div>
    </div>
  );
}
