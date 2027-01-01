import React from 'react';
import { Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import WalletOverviewCards from '../components/wallet/WalletOverviewCards';
import WalletActionBar from '../components/wallet/WalletActionBar';
import DailyMissionsList from '../components/wallet/DailyMissionsList';
import WithdrawalStatusTracker from '../components/wallet/WithdrawalStatusTracker';
import TransactionHistory from '../components/wallet/TransactionHistory';
import RewardDisclaimer from '../components/wallet/RewardDisclaimer';

export default function WalletScreen() {
  const { t } = useApp();
  const wp = t.walletPage;

  return (
    <div className="animate-fade-in w-full lg:px-6 xl:px-8 lg:py-5">
      {/* Mobile Page Header */}
      <div className="lg:hidden px-4 pt-4 pb-1 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <Wallet className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-navy leading-tight">{wp.title}</h1>
          <p className="text-[11px] text-slate-500 font-medium leading-tight">{wp.subtitle}</p>
        </div>
      </div>

      <WalletOverviewCards />
      <WalletActionBar />
      <WithdrawalStatusTracker />
      <DailyMissionsList />
      <TransactionHistory />
      <RewardDisclaimer />
    </div>
  );
}
