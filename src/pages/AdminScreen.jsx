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
    <div className="max-w-7xl mx-auto w-full px-4 lg:px-6 xl:px-8 pt-4 lg:py-6 mb-6 space-y-5">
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
