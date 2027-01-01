import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import MobileShell from './components/layout/MobileShell';
import TopHeader from './components/layout/TopHeader';
import BottomNav from './components/layout/BottomNav';
import AppFooter from './components/layout/AppFooter';
import HomeScreen from './pages/HomeScreen';
import GamesScreen from './pages/GamesScreen';
import ReelsScreen from './pages/ReelsScreen';
import ShoppingScreen from './pages/ShoppingScreen';
import CreatorZoneScreen from './pages/CreatorZoneScreen';
import WalletScreen from './pages/WalletScreen';
import AdvertiserScreen from './pages/AdvertiserScreen';
import ProfileScreen from './pages/ProfileScreen';
import AdminScreen from './pages/AdminScreen';
import CitySelectorModal from './components/modals/CitySelectorModal';
import QrCouponModal from './components/modals/QrCouponModal';
import MissionModal from './components/modals/MissionModal';
import QuizModal from './components/modals/QuizModal';
import CommentsModal from './components/modals/CommentsModal';
import UploadReelModal from './components/modals/UploadReelModal';
import WithdrawModal from './components/modals/WithdrawModal';
import CreateCampaignModal from './components/modals/CreateCampaignModal';
import EditProfileModal from './components/modals/EditProfileModal';
import PostCommentsModal from './components/modals/PostCommentsModal';
import PackageBookingModal from './components/modals/PackageBookingModal';
import VendorQuoteModal from './components/modals/VendorQuoteModal';
import MiniCinemaModal from './components/modals/MiniCinemaModal';
import SponsorBattleModal from './components/modals/SponsorBattleModal';
import ScanQrModal from './components/modals/ScanQrModal';
import NotificationDrawer from './components/layout/NotificationDrawer';
import Toast from './components/common/Toast';

function AppContent() {
  const { activeTab } = useApp();

  // Scroll smoothly to top on every tab / mode switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'games':
        return <GamesScreen />;
      case 'reels':
        return <ReelsScreen />;
      case 'shopping':
        return <ShoppingScreen />;
      case 'creator':
        return <CreatorZoneScreen />;
      case 'wallet':
        return <WalletScreen />;
      case 'advertiser':
        return <AdvertiserScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'admin':
        return <AdminScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <MobileShell>
      <TopHeader />

      <main
        className={`flex-1 ${
          activeTab === 'reels' ? 'pb-2 lg:pb-4' : 'pb-2 lg:pb-3'
        }`}
      >
        <div key={activeTab} className="animate-page-enter">
          {renderScreen()}
        </div>
      </main>

      <AppFooter />

      <BottomNav />

      {/* Interactive Modals & Toast Feedback */}
      <CitySelectorModal />
      <QrCouponModal />
      <MissionModal />
      <QuizModal />
      <CommentsModal />
      <UploadReelModal />
      <WithdrawModal />
      <CreateCampaignModal />
      <EditProfileModal />
      <PostCommentsModal />
      <PackageBookingModal />
      <VendorQuoteModal />
      <MiniCinemaModal />
      <SponsorBattleModal />
      <ScanQrModal />
      <NotificationDrawer />
      <Toast />
    </MobileShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
