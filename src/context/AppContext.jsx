import React, { createContext, useContext, useState, useCallback } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { CITIES, INDORE_AREAS, INITIAL_NOTIFICATIONS, USER_PROFILE } from '../data/mockData';
import { INITIAL_REELS, INITIAL_REEL_COMMENTS } from '../data/reelsData';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_PENDING_CASH,
  ACTIVE_COUPONS_COUNT,
} from '../data/walletData';
import { INITIAL_CAMPAIGNS, SAMPLE_CREATIVES } from '../data/advertiserData';
import { INITIAL_COMMUNITY_POSTS, INITIAL_POST_COMMENTS } from '../data/communityData';
import {
  INITIAL_APPROVAL_QUEUE,
  INITIAL_MANAGED_USERS,
  INITIAL_FLAGGED_CONTENT,
  INITIAL_WITHDRAWAL_REQUESTS,
  INITIAL_AUDIT_LEDGER,
  INITIAL_FRAUD_ALERTS,
} from '../data/adminData';
import { INITIAL_OPINION_BATTLES } from '../data/opinionBattleData';
import reelFood from '../assets/reel_food.jpg';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCity, setSelectedCity] = useState(CITIES[0]); // Default: Indore, MP
  const [selectedArea, setSelectedArea] = useState(INDORE_AREAS[0]); // Default: All Indore
  const [xp, setXp] = useState(USER_PROFILE.xpCurrent);
  const [cash, setCash] = useState(USER_PROFILE.cashBalance);
  const [pendingCash, setPendingCash] = useState(INITIAL_PENDING_CASH);
  const [totalEarnings, setTotalEarnings] = useState(USER_PROFILE.cashBalance + INITIAL_PENDING_CASH);
  const [todayEarnings, setTodayEarnings] = useState(18);
  const [streakDays, setStreakDays] = useState(USER_PROFILE.streakDays);
  const [dailyBonusClaimed, setDailyBonusClaimed] = useState(false);
  const [checkedInDays, setCheckedInDays] = useState([1, 2, 3, 4, 5, 6]);
  const [appliedCollabIds, setAppliedCollabIds] = useState([]);
  const [couponsCount, setCouponsCount] = useState(ACTIVE_COUPONS_COUNT);
  const [completedMissions, setCompletedMissions] = useState([]);
  const [completedDailyTaskIds, setCompletedDailyTaskIds] = useState([]);
  const [joinedChampionship, setJoinedChampionship] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [toast, setToast] = useState(null);

  // Reels states
  const [reelsList, setReelsList] = useState(INITIAL_REELS);
  const [likedReelIds, setLikedReelIds] = useState([]);
  const [followedCreators, setFollowedCreators] = useState([]);
  const [claimedReelXpIds, setClaimedReelXpIds] = useState([]);
  const [reelCommentsMap, setReelCommentsMap] = useState(INITIAL_REEL_COMMENTS);

  // Advertiser states
  const [advertiserCampaigns, setAdvertiserCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [adBudgetRemaining, setAdBudgetRemaining] = useState(4200);
  const [showCreateCampaignModal, setShowCreateCampaignModal] = useState(false);

  // Profile & Community states
  const [userProfile, setUserProfile] = useState({
    name: USER_PROFILE.fullName,
    handle: '@indore_user',
    bio: 'Explorer • Cricket fan • Saving big at Indore cafés & local shops!',
    city: 'Indore, MP',
    trustScore: 92,
    followers: 1240,
    followingBase: 184,
  });
  const [communityPosts, setCommunityPosts] = useState(INITIAL_COMMUNITY_POSTS);
  const [likedPostIds, setLikedPostIds] = useState([]);
  const [blockedHandles, setBlockedHandles] = useState([]);
  const [postCommentsMap, setPostCommentsMap] = useState(INITIAL_POST_COMMENTS);
  const [isPrivateAccount, setIsPrivateAccount] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);

  // Shared Admin states (live synced with Advertiser, Wallet, Reels & Community!)
  const [adApprovalQueue, setAdApprovalQueue] = useState(INITIAL_APPROVAL_QUEUE);
  const [managedUsers, setManagedUsers] = useState(INITIAL_MANAGED_USERS);
  const [flaggedContent, setFlaggedContent] = useState(INITIAL_FLAGGED_CONTENT);
  const [adminWithdrawals, setAdminWithdrawals] = useState(INITIAL_WITHDRAWAL_REQUESTS);
  const [auditLedger, setAuditLedger] = useState(INITIAL_AUDIT_LEDGER);
  const [fraudAlerts, setFraudAlerts] = useState(INITIAL_FRAUD_ALERTS);

  // Modal states
  const [showCityModal, setShowCityModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeCoupon, setActiveCoupon] = useState(null);
  const [activeMission, setActiveMission] = useState(null);
  const [activeQuizId, setActiveQuizId] = useState(null);
  const [activeCommentReelId, setActiveCommentReelId] = useState(null);
  const [showUploadReelModal, setShowUploadReelModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showScanQrModal, setShowScanQrModal] = useState(false);

  // 360° Marketplace, Vendors, Mini-Cinema & Opinion Battle states
  const [selectedPackageForBooking, setSelectedPackageForBooking] = useState(null);
  const [selectedVendorForQuote, setSelectedVendorForQuote] = useState(null);
  const [vendorQuotes, setVendorQuotes] = useState([]);
  const [activeCinemaVideo, setActiveCinemaVideo] = useState(null);
  const [watchedCinemaIds, setWatchedCinemaIds] = useState([]);
  const [votedBattles, setVotedBattles] = useState({});
  const [battleVotes, setBattleVotes] = useState(() =>
    INITIAL_OPINION_BATTLES.reduce((acc, b) => {
      acc[b.id] = { a: b.optionA.initialVotes, b: b.optionB.initialVotes };
      return acc;
    }, {})
  );
  const [showSponsorBattleModal, setShowSponsorBattleModal] = useState(false);

  const t = TRANSLATIONS[language];

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2500 ? null : prev));
    }, 2600);
  }, []);

  const pushTransaction = useCallback((tx) => {
    const id = `ADM-261229-${Math.floor(10 + Math.random() * 89)}`;
    const date = '29 Dec 2026';
    setTransactions((prev) => [{ id, date, ...tx }, ...prev]);
  }, []);

  const appendAuditEntry = useCallback((entry) => {
    const id = `TXN-${Math.floor(88500 + Math.random() * 999)}`;
    setAuditLedger((prev) => [{ id, timestamp: '29 Dec 2026, Just now', ...entry }, ...prev]);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'hi' : 'en';
      showToast(next === 'hi' ? 'भाषा हिंदी में बदल गई' : 'Language switched to English', 'info');
      return next;
    });
  }, [showToast]);

  const selectCity = useCallback(
    (city) => {
      setSelectedCity(city);
      setSelectedArea(INDORE_AREAS[0]);
      setShowCityModal(false);
      showToast(
        language === 'hi'
          ? `यहाँ के ऑफर्स दिख रहे हैं: ${city.nameHi}`
          : `Showing offers for ${city.name}`,
        'info'
      );
    },
    [language, showToast]
  );

  const selectArea = useCallback(
    (area) => {
      setSelectedCity(CITIES[0]); // Indore
      setSelectedArea(area);
      const label =
        area.id === 'all'
          ? language === 'hi'
            ? 'पूरा इंदौर'
            : 'All Indore'
          : language === 'hi'
            ? `${area.nameHi}, इंदौर`
            : `${area.name}, Indore`;
      showToast(
        language === 'hi'
          ? `यहाँ के ऑफर्स दिख रहे हैं: ${label}`
          : `Showing offers for ${label}`,
        'info'
      );
    },
    [language, showToast]
  );

  const addXp = useCallback(
    (amount, customMessage, activityLabel, activityLabelHi) => {
      if (amount <= 0) return;
      setXp((prev) => prev + amount);
      pushTransaction({
        activity: activityLabel || 'Quiz / Activity XP Bonus',
        activityHi: activityLabelHi || activityLabel || 'क्विज़ / एक्टिविटी XP बोनस',
        type: 'earned',
        amount: `+${amount} XP`,
        isXp: true,
        status: 'Approved',
      });
      showToast(
        customMessage ||
          (language === 'hi'
            ? `+${amount} XP वॉलेट में जोड़े गए!`
            : `+${amount} XP added to your Wallet!`),
        'xp'
      );
    },
    [language, pushTransaction, showToast]
  );

  const joinChampionship = useCallback(() => {
    if (joinedChampionship) return;
    setJoinedChampionship(true);
    setXp((prev) => prev + 25);
    pushTransaction({
      activity: 'Weekly Championship Join Bonus',
      activityHi: 'साप्ताहिक प्रतियोगिता जॉइन बोनस',
      type: 'earned',
      amount: '+25 XP',
      isXp: true,
      status: 'Approved',
    });
    showToast(
      language === 'hi'
        ? 'प्रतियोगिता में जुड़ गए! +25 XP बोनस 🎉'
        : 'Joined Weekly Championship! +25 XP bonus 🎉',
      'xp'
    );
  }, [joinedChampionship, language, pushTransaction, showToast]);

  const completeMission = useCallback(
    (mission) => {
      if (completedMissions.includes(mission.id)) return;
      setCompletedMissions((prev) => [...prev, mission.id]);
      if (mission.rewardType === 'cash') {
        setCash((prev) => prev + mission.rewardValue);
        setTotalEarnings((prev) => prev + mission.rewardValue);
        setTodayEarnings((prev) => prev + mission.rewardValue);
        pushTransaction({
          activity: `${mission.brand} Sponsored Mission`,
          activityHi: `${mission.brand} स्पॉन्सर्ड मिशन`,
          type: 'earned',
          amount: `+₹${mission.rewardValue}.00`,
          isXp: false,
          status: 'Approved',
        });
        showToast(
          language === 'hi'
            ? `${mission.rewardLabel} वॉलेट में जोड़े गए!`
            : `${mission.rewardLabel} added to your Wallet!`,
          'cash'
        );
      } else {
        setXp((prev) => prev + mission.rewardValue);
        pushTransaction({
          activity: `${mission.brand} Task Bonus`,
          activityHi: `${mission.brand} टास्क बोनस`,
          type: 'earned',
          amount: `+${mission.rewardValue} XP`,
          isXp: true,
          status: 'Approved',
        });
        showToast(
          language === 'hi'
            ? `${mission.rewardLabel} कमाए गए!`
            : `Earned ${mission.rewardLabel}!`,
          'xp'
        );
      }
      setActiveMission(null);
    },
    [completedMissions, language, pushTransaction, showToast]
  );

  const claimDailyTask = useCallback(
    (task) => {
      if (completedDailyTaskIds.includes(task.id)) return;
      setCompletedDailyTaskIds((prev) => [...prev, task.id]);
      if (task.rewardType === 'cash') {
        setCash((prev) => prev + task.rewardValue);
        setTotalEarnings((prev) => prev + task.rewardValue);
        setTodayEarnings((prev) => prev + task.rewardValue);
        pushTransaction({
          activity: task.title,
          activityHi: task.titleHi,
          type: 'earned',
          amount: `+₹${task.rewardValue}.00`,
          isXp: false,
          status: 'Approved',
        });
        showToast(
          language === 'hi'
            ? `+₹${task.rewardValue} वॉलेट में जोड़े गए!`
            : `+₹${task.rewardValue} credited to Wallet!`,
          'cash'
        );
      } else {
        setXp((prev) => prev + task.rewardValue);
        pushTransaction({
          activity: task.title,
          activityHi: task.titleHi,
          type: 'earned',
          amount: `+${task.rewardValue} XP`,
          isXp: true,
          status: 'Approved',
        });
        showToast(
          language === 'hi'
            ? `+${task.rewardValue} XP जोड़े गए!`
            : `+${task.rewardValue} XP earned!`,
          'xp'
        );
      }
    },
    [completedDailyTaskIds, language, pushTransaction, showToast]
  );

  // Synced with Admin Panel Withdrawal Requests & Audit Ledger!
  const withdrawMoney = useCallback(
    ({ amount, method, target }) => {
      const numeric = Number(amount);
      if (numeric < 100 || numeric > cash) return false;
      const prevBal = cash;
      const newBal = cash - numeric;
      setCash(newBal);
      pushTransaction({
        activity:
          method === 'upi' ? `UPI Withdrawal (${target})` : `Bank Transfer (${target})`,
        activityHi:
          method === 'upi' ? `UPI निकासी (${target})` : `बैंक ट्रांसफर (${target})`,
        type: 'withdrawal',
        amount: `-₹${numeric.toFixed(2)}`,
        isXp: false,
        status: 'Pending',
      });
      // Push live into Admin Panel pending withdrawal requests!
      setAdminWithdrawals((prev) => [
        {
          id: `WDR-${Math.floor(910 + Math.random() * 89)}`,
          user: `${userProfile.name} (${userProfile.handle})`,
          method: method === 'upi' ? 'UPI' : 'Bank',
          destination: target,
          amount: numeric,
          prevBalance: prevBal,
          kyc: '18+ Verified',
          requestedAt: 'Just now',
          status: 'Pending',
        },
        ...prev,
      ]);
      appendAuditEntry({
        user: userProfile.handle,
        type: 'Debit',
        amount: `-₹${numeric.toFixed(2)}`,
        prevBalance: `₹${prevBal.toFixed(2)}`,
        newBalance: `₹${newBal.toFixed(2)}`,
        note: `User requested ${method.toUpperCase()} withdrawal (pending admin approval)`,
      });
      setShowWithdrawModal(false);
      showToast(
        language === 'hi'
          ? `₹${numeric.toFixed(2)} का निकासी अनुरोध सबमिट हुआ!`
          : `Withdrawal request for ₹${numeric.toFixed(2)} submitted!`,
        'success'
      );
      return true;
    },
    [cash, userProfile.name, userProfile.handle, language, pushTransaction, appendAuditEntry, showToast]
  );

  // Reels interactive actions
  const toggleLikeReel = useCallback((reelId) => {
    setLikedReelIds((prev) =>
      prev.includes(reelId) ? prev.filter((id) => id !== reelId) : [...prev, reelId]
    );
  }, []);

  const toggleFollowCreator = useCallback(
    (handle) => {
      setFollowedCreators((prev) => {
        const exists = prev.includes(handle);
        const next = exists ? prev.filter((h) => h !== handle) : [...prev, handle];
        showToast(
          exists
            ? language === 'hi'
              ? `${handle} को अनफॉलो किया`
              : `Unfollowed ${handle}`
            : language === 'hi'
              ? `अब आप ${handle} को फॉलो कर रहे हैं`
              : `Following ${handle}!`,
          'info'
        );
        return next;
      });
    },
    [language, showToast]
  );

  const claimReelXp = useCallback(
    (reelId, amount) => {
      if (claimedReelXpIds.includes(reelId) || amount <= 0) return;
      setClaimedReelXpIds((prev) => [...prev, reelId]);
      setXp((prev) => prev + amount);
      pushTransaction({
        activity: 'Sponsored Reel Watch Reward',
        activityHi: 'स्पॉन्सर्ड रील रिवॉर्ड',
        type: 'earned',
        amount: `+${amount} XP`,
        isXp: true,
        status: 'Approved',
      });
      showToast(
        language === 'hi'
          ? `स्पॉन्सर्ड रील देखी! +${amount} XP मिले 🎉`
          : `Sponsored Reel watched! +${amount} XP earned 🎉`,
        'xp'
      );
    },
    [claimedReelXpIds, language, pushTransaction, showToast]
  );

  const addReelComment = useCallback(
    (reelId, text) => {
      const clean = text.trim();
      if (!clean) return;
      const newComment = {
        id: `cm-${Date.now()}`,
        user: userProfile.handle,
        text: clean,
        time: 'now',
      };
      setReelCommentsMap((prev) => ({
        ...prev,
        [reelId]: [newComment, ...(prev[reelId] || [])],
      }));
    },
    [userProfile.handle]
  );

  const addUploadedReel = useCallback(
    ({ caption, category, image }) => {
      const newReel = {
        id: `reel-${Date.now()}`,
        creator: userProfile.handle,
        creatorName: userProfile.name,
        initials: userProfile.name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        avatarBg: 'from-brand-light to-gold',
        category,
        tags: [category, 'local'],
        caption,
        captionHi: caption,
        duration: '0:30',
        views: '1',
        likes: 1,
        commentsCount: 0,
        isSponsored: false,
        xpReward: 0,
        image,
      };
      setReelsList((prev) => [newReel, ...prev]);
      setReelCommentsMap((prev) => ({ ...prev, [newReel.id]: [] }));
      setXp((prev) => prev + 15);
      pushTransaction({
        activity: 'Creator Reel Upload Bonus',
        activityHi: 'क्रिएटर रील अपलोड बोनस',
        type: 'earned',
        amount: '+15 XP',
        isXp: true,
        status: 'Approved',
      });
      setShowUploadReelModal(false);
      showToast(
        language === 'hi'
          ? 'रील पोस्ट हो गई! +15 XP क्रिएटर बोनस 🎉'
          : 'Reel posted! +15 XP creator bonus 🎉',
        'xp'
      );
      return newReel.id;
    },
    [userProfile.handle, userProfile.name, language, pushTransaction, showToast]
  );

  // Synced Advertiser -> Admin Approval Queue flow!
  const addCampaign = useCallback(
    (payload) => {
      const campaignId = `CMP-${Math.floor(200 + Math.random() * 799)}`;
      const newCampaign = {
        id: campaignId,
        name: payload.headline,
        nameHi: payload.headline,
        adType: payload.adTypeLabel,
        adTypeHi: payload.adTypeLabelHi,
        city: payload.city,
        budget: payload.budget,
        budgetSpent: 0,
        verifiedViews: 0,
        clicks: 0,
        qrRedeemed: 0,
        status: 'Pending Approval',
        duration: payload.duration,
      };
      setAdvertiserCampaigns((prev) => [newCampaign, ...prev]);

      // Push directly into the Admin Panel's Ad Approval Queue!
      setAdApprovalQueue((prev) => [
        {
          id: `ADQ-${Math.floor(400 + Math.random() * 599)}`,
          campaignId,
          campaignName: payload.headline,
          advertiser: userProfile.name,
          adType: payload.adTypeLabel,
          city: payload.city,
          budget: payload.budget,
          image: payload.creativeUrl || SAMPLE_CREATIVES[0].image,
          submittedAt: 'Just now',
          status: 'Pending',
        },
        ...prev,
      ]);

      setShowCreateCampaignModal(false);
      showToast(
        language === 'hi'
          ? 'कैंपेन सबमिट हुआ! अब एडमिन पैनल की अप्रूवल कतार में दिख रहा है।'
          : 'Campaign submitted! Now visible in Admin Ad Approval Queue.',
        'success'
      );
    },
    [userProfile.name, language, showToast]
  );

  // Admin Panel Approve / Reject handlers -> LIVE sync back to Advertiser Dashboard!
  const approveAdRequest = useCallback(
    (item) => {
      setAdApprovalQueue((prev) => prev.filter((q) => q.id !== item.id));

      // Update matching campaign status in Advertiser Dashboard
      setAdvertiserCampaigns((prev) => {
        const match = prev.find(
          (c) => (item.campaignId && c.id === item.campaignId) || c.name === item.campaignName
        );
        if (match) {
          return prev.map((c) => (c.id === match.id ? { ...c, status: 'Active' } : c));
        }
        return prev;
      });

      appendAuditEntry({
        user: item.advertiser,
        type: 'Credit',
        amount: `₹${Number(item.budget).toLocaleString('en-IN')}`,
        prevBalance: 'Escrow',
        newBalance: 'Active Ad',
        note: `Super Admin approved ${item.id} (${item.city})`,
      });
      showToast(t.adminPage.approvals.approvedToast, 'success');
    },
    [appendAuditEntry, showToast, t.adminPage.approvals.approvedToast]
  );

  const rejectAdRequest = useCallback(
    (item, reason) => {
      setAdApprovalQueue((prev) => prev.filter((q) => q.id !== item.id));

      // Update matching campaign status to Rejected with reason in Advertiser Dashboard!
      setAdvertiserCampaigns((prev) =>
        prev.map((c) =>
          (item.campaignId && c.id === item.campaignId) || c.name === item.campaignName
            ? { ...c, status: 'Rejected', rejectReason: reason }
            : c
        )
      );

      appendAuditEntry({
        user: item.advertiser,
        type: 'Credit',
        amount: '₹0.00',
        prevBalance: 'Pending',
        newBalance: 'Rejected',
        note: `Rejected ${item.id}: ${reason}`,
      });
      showToast(t.adminPage.approvals.rejectedToast, 'info');
    },
    [appendAuditEntry, showToast, t.adminPage.approvals.rejectedToast]
  );

  const updateManagedUserStatus = useCallback(
    (usr, status) => {
      setManagedUsers((prev) => prev.map((u) => (u.id === usr.id ? { ...u, status } : u)));
      showToast(`${usr.handle} status updated to ${status}.`, 'info');
    },
    [showToast]
  );

  const keepFlaggedItem = useCallback(
    (item) => {
      setFlaggedContent((prev) => prev.filter((f) => f.id !== item.id));
      showToast(t.adminPage.moderation.keptToast, 'success');
    },
    [showToast, t.adminPage.moderation.keptToast]
  );

  const removeFlaggedItem = useCallback(
    (item) => {
      setFlaggedContent((prev) => prev.filter((f) => f.id !== item.id));
      appendAuditEntry({
        user: item.creator,
        type: 'Debit',
        amount: '0 XP',
        prevBalance: 'Live',
        newBalance: 'Removed',
        note: `Removed flagged ${item.type} (${item.id})`,
      });
      showToast(t.adminPage.moderation.removedToast, 'info');
    },
    [appendAuditEntry, showToast, t.adminPage.moderation.removedToast]
  );

  const approveAdminWithdrawal = useCallback(
    (req) => {
      setAdminWithdrawals((prev) =>
        prev.map((w) => (w.id === req.id ? { ...w, status: 'Approved' } : w))
      );
      appendAuditEntry({
        user: req.user.split('(')[1]?.replace(')', '') || req.user,
        type: 'Debit',
        amount: `-₹${req.amount.toFixed(2)}`,
        prevBalance: `₹${req.prevBalance.toFixed(2)}`,
        newBalance: `₹${Math.max(0, req.prevBalance - req.amount).toFixed(2)}`,
        note: `Super Admin approved ${req.method} payout (${req.id})`,
      });
      showToast(`Withdrawal ${req.id} (₹${req.amount}) approved & logged.`, 'success');
    },
    [appendAuditEntry, showToast]
  );

  const holdAdminWithdrawal = useCallback(
    (req) => {
      setAdminWithdrawals((prev) =>
        prev.map((w) => (w.id === req.id ? { ...w, status: 'On Hold' } : w))
      );
      showToast(`Withdrawal ${req.id} placed on hold for KYC review.`, 'info');
    },
    [showToast]
  );

  const updateFraudAlert = useCallback(
    (alert, status) => {
      setFraudAlerts((prev) => prev.map((a) => (a.id === alert.id ? { ...a, status } : a)));
      showToast(`Alert ${alert.id} marked as ${status}.`, status === 'Blocked' ? 'info' : 'success');
    },
    [showToast]
  );

  // Profile & Community handlers
  const updateProfile = useCallback(
    (updates) => {
      setUserProfile((prev) => ({ ...prev, ...updates }));
      setShowEditProfileModal(false);
      showToast(
        language === 'hi' ? 'प्रोफ़ाइल सफलतापूर्वक अपडेट हुई!' : 'Profile updated successfully!',
        'success'
      );
    },
    [language, showToast]
  );

  const addCommunityPost = useCallback(
    ({ text, tag, group, image }) => {
      const clean = text.trim();
      if (!clean) return;
      const newPost = {
        id: `cp-${Date.now()}`,
        author: userProfile.name,
        handle: userProfile.handle,
        initials: userProfile.name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        avatarBg: 'from-brand-light to-gold',
        city: tag === 'Bhopal' ? 'Bhopal' : 'Indore',
        group: group || 'indore',
        tag,
        time: 'Just now',
        text: clean,
        textHi: clean,
        image: image || null,
        likes: 1,
        isMine: true,
      };
      setCommunityPosts((prev) => [newPost, ...prev]);
      setPostCommentsMap((prev) => ({ ...prev, [newPost.id]: [] }));
      setXp((prev) => prev + 10);
      pushTransaction({
        activity: 'Community Post Bonus',
        activityHi: 'कम्युनिटी पोस्ट बोनस',
        type: 'earned',
        amount: '+10 XP',
        isXp: true,
        status: 'Approved',
      });
      showToast(
        language === 'hi'
          ? 'लोकल कम्युनिटी में पोस्ट हुआ! +10 XP'
          : 'Posted to Local Community! +10 XP',
        'xp'
      );
    },
    [userProfile, language, pushTransaction, showToast]
  );

  const toggleLikePost = useCallback((postId) => {
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  }, []);

  const blockUser = useCallback(
    (handle) => {
      setBlockedHandles((prev) => (prev.includes(handle) ? prev : [...prev, handle]));
      showToast(
        language === 'hi'
          ? `${handle} को ब्लॉक कर दिया गया है। उनकी पोस्ट्स अब छुपा दी गई हैं।`
          : `${handle} has been blocked. Their posts are now hidden.`,
        'info'
      );
    },
    [language, showToast]
  );

  const addPostComment = useCallback(
    (postId, text) => {
      const clean = text.trim();
      if (!clean) return;
      const cm = {
        id: `pc-${Date.now()}`,
        user: userProfile.handle,
        text: clean,
        time: 'now',
      };
      setPostCommentsMap((prev) => ({
        ...prev,
        [postId]: [cm, ...(prev[postId] || [])],
      }));
    },
    [userProfile.handle]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Scan Shop QR quick redeem -> credits Wallet Cash, updates couponsCount, Transaction History & Notifications!
  const redeemScannedQr = useCallback(
    (shopQr) => {
      setCash((prev) => prev + shopQr.reward);
      setTotalEarnings((prev) => prev + shopQr.reward);
      setTodayEarnings((prev) => prev + shopQr.reward);
      setCouponsCount((prev) => prev + 1);
      pushTransaction({
        activity: `QR Redeemed — ${shopQr.shop}, ${shopQr.area.split(',')[0]}`,
        activityHi: `QR रिडीम — ${shopQr.shop}, ${shopQr.area.split(',')[0]}`,
        type: 'earned',
        amount: `+₹${shopQr.reward}.00`,
        isXp: false,
        status: 'Approved',
      });
      setNotifications((prev) => [
        {
          id: `n-qr-${Date.now()}`,
          group: 'today',
          title: `🎉 Coupon Redeemed at ${shopQr.shop}! +₹${shopQr.reward} Added`,
          titleHi: `🎉 ${shopQr.shop} पर कूपन रिडीम हुआ! +₹${shopQr.reward} जुड़े`,
          desc: `Code ${shopQr.code} verified at counter.`,
          descHi: `कोड ${shopQr.code} काउंटर पर वेरीफाई हुआ।`,
          time: 'Just now',
          timeHi: 'अभी',
          targetTab: 'wallet',
          unread: true,
        },
        ...prev,
      ]);
      showToast(
        language === 'hi'
          ? `${shopQr.shop} पर कूपन रिडीम! +₹${shopQr.reward} रिवॉर्ड जुड़ा`
          : `Coupon Redeemed at ${shopQr.shop}! +₹${shopQr.reward} Reward Added`,
        'cash'
      );
    },
    [language, pushTransaction, showToast]
  );

  // Book a 360° Combo Package -> Live syncs with Advertiser Campaigns & Admin Approval Queue
  const bookComboPackage = useCallback(
    ({ pkg, city }) => {
      const campaignId = `PKG-${Math.floor(300 + Math.random() * 699)}`;
      const newCampaign = {
        id: campaignId,
        name: `${pkg.name} (${city})`,
        nameHi: `${pkg.nameHi} (${city})`,
        adType: pkg.adTypeLabel,
        adTypeHi: pkg.adTypeLabelHi,
        city,
        budget: pkg.price,
        budgetSpent: 0,
        verifiedViews: 0,
        clicks: 0,
        qrRedeemed: 0,
        status: 'Pending Approval',
        duration: '30 Days',
      };
      setAdvertiserCampaigns((prev) => [newCampaign, ...prev]);
      setAdApprovalQueue((prev) => [
        {
          id: `ADQ-${Math.floor(500 + Math.random() * 499)}`,
          campaignId,
          campaignName: `${pkg.name} — ${city}`,
          advertiser: userProfile.name,
          adType: pkg.adTypeLabel,
          city,
          budget: pkg.price,
          image: pkg.creative || reelFood,
          submittedAt: 'Just now',
          status: 'Pending',
        },
        ...prev,
      ]);
      setSelectedPackageForBooking(null);
      showToast(
        language === 'hi'
          ? `${pkg.nameHi} बुक हुआ! आपके कैंपेन और एडमिन कतार में जुड़ गया।`
          : `${pkg.name} booked! Added to Campaigns & Admin Queue.`,
        'success'
      );
    },
    [language, showToast, userProfile.name]
  );

  // Local Print & Outdoor Vendor Quote Request
  const submitVendorQuote = useCallback(
    ({ vendor, service, quantity, city, phone, note }) => {
      const quote = {
        id: `QTE-${Date.now()}`,
        vendorId: vendor.id,
        vendorName: vendor.name,
        service,
        quantity,
        city,
        phone,
        note,
        createdAt: 'Just now',
      };
      setVendorQuotes((prev) => [quote, ...prev]);
      setSelectedVendorForQuote(null);
      showToast(t.vendors.quoteModal.submittedToast, 'success');
    },
    [showToast, t.vendors.quoteModal.submittedToast]
  );

  // Regional Mini-Cinema XP Claim
  const claimCinemaXp = useCallback(
    (video) => {
      if (watchedCinemaIds.includes(video.id)) return;
      setWatchedCinemaIds((prev) => [...prev, video.id]);
      setXp((prev) => prev + video.xpReward);
      pushTransaction({
        activity: `Mini-Cinema: ${video.title}`,
        activityHi: `मिनी-सिनेमा: ${video.titleHi}`,
        type: 'earned',
        amount: `+${video.xpReward} XP`,
        isXp: true,
        status: 'Approved',
      });
      showToast(
        language === 'hi'
          ? `मिनी-सिनेमा पूरा देखा! +${video.xpReward} XP मिले 🎬`
          : `Mini-Cinema watched! +${video.xpReward} XP earned 🎬`,
        'xp'
      );
    },
    [language, pushTransaction, showToast, watchedCinemaIds]
  );

  // Free Public Opinion Battle Vote (No Betting, Instant +10 XP)
  const castOpinionVote = useCallback(
    (battle, choice) => {
      if (votedBattles[battle.id]) return;
      setVotedBattles((prev) => ({ ...prev, [battle.id]: choice }));
      setBattleVotes((prev) => {
        const current = prev[battle.id] || {
          a: battle.optionA.initialVotes,
          b: battle.optionB.initialVotes,
        };
        return {
          ...prev,
          [battle.id]: {
            a: current.a + (choice === 'A' ? 1 : 0),
            b: current.b + (choice === 'B' ? 1 : 0),
          },
        };
      });
      setXp((prev) => prev + battle.xpReward);
      pushTransaction({
        activity: `Opinion Battle Vote: ${battle.question}`,
        activityHi: `ओपिनियन बैटल वोट: ${battle.questionHi}`,
        type: 'earned',
        amount: `+${battle.xpReward} XP`,
        isXp: true,
        status: 'Approved',
      });
      showToast(
        language === 'hi'
          ? `वोट दर्ज हुआ! +${battle.xpReward} XP वॉलेट में जुड़े 🎉`
          : `Free vote counted! +${battle.xpReward} XP added to Wallet 🎉`,
        'xp'
      );
    },
    [language, pushTransaction, showToast, votedBattles]
  );

  // Sponsor Front-Page Opinion Battle Inquiry
  const submitBattleSponsorship = useCallback(
    ({ brandName, topic, city, contact }) => {
      const campaignId = `BTL-${Math.floor(100 + Math.random() * 899)}`;
      setAdApprovalQueue((prev) => [
        {
          id: `ADQ-${Math.floor(600 + Math.random() * 399)}`,
          campaignId,
          campaignName: `Opinion Battle: ${topic}`,
          advertiser: `${brandName} (${contact})`,
          adType: 'Opinion Battle Sponsor',
          city,
          budget: 7500,
          image: reelFood,
          submittedAt: 'Just now',
          status: 'Pending',
        },
        ...prev,
      ]);
      setShowSponsorBattleModal(false);
      showToast(t.opinionBattle.modal.successToast, 'success');
    },
    [showToast, t.opinionBattle.modal.successToast]
  );

  const claimDailyBonus = useCallback(() => {
    if (dailyBonusClaimed) return;
    setDailyBonusClaimed(true);
    setCheckedInDays((prev) => (prev.includes(7) ? prev : [...prev, 7]));
    setStreakDays((prev) => prev + 1);
    setXp((prev) => prev + 100);
    setCash((prev) => prev + 5);
    setTotalEarnings((prev) => prev + 5);
    setTodayEarnings((prev) => prev + 5);
    pushTransaction({
      activity: 'Day 7 Daily Check-in Streak Bonus',
      activityHi: 'दिन 7 डेली चेक-इन स्ट्रीक बोनस',
      type: 'earned',
      amount: '+100 XP & +₹5',
      isXp: false,
      status: 'Approved',
    });
    showToast(
      language === 'hi'
        ? 'बधाई! +100 XP और +₹5 डेली स्ट्रीक बोनस मिला 🔥'
        : 'Day 7 Bonus claimed! +100 XP & +₹5 added 🔥',
      'cash'
    );
  }, [dailyBonusClaimed, language, pushTransaction, showToast]);

  const applyBrandCollab = useCallback(
    (collab) => {
      if (appliedCollabIds.includes(collab.id)) return;
      setAppliedCollabIds((prev) => [...prev, collab.id]);
      showToast(
        language === 'hi'
          ? `${collab.brand} कोलैबरेशन के लिए आवेदन भेजा गया!`
          : `Applied to ${collab.brand} collaboration!`,
        'success'
      );
    },
    [appliedCollabIds, language, showToast]
  );

  const redeemShoppingDeal = useCallback(
    (deal) => {
      if (xp >= deal.coinsDiscount) {
        setXp((prev) => prev - deal.coinsDiscount);
        pushTransaction({
          activity: `Coin Discount — ${deal.store}`,
          activityHi: `कॉइन डिस्काउंट — ${deal.store}`,
          type: 'coupon',
          amount: `-${deal.coinsDiscount} XP`,
          isXp: true,
          status: 'Approved',
        });
      }
      setCouponsCount((prev) => prev + 1);
      setActiveCoupon({
        id: deal.id,
        shop: deal.store,
        area: deal.area,
        category: deal.badge,
        categoryHi: deal.badgeHi,
        discount: deal.discountTag.replace(' OFF', ''),
        headline: language === 'hi' ? deal.titleHi : deal.title,
        headlineHi: deal.titleHi,
        validTill: deal.validTill,
        distance: deal.isLocal ? 'Indore' : 'Online',
        code: deal.code,
        badgeColor: 'bg-brand',
        emoji: '🛍️',
      });
      showToast(
        language === 'hi'
          ? `${deal.store} कूपन अनलॉक हुआ! (${deal.code})`
          : `${deal.store} coupon unlocked! (${deal.code})`,
        'success'
      );
    },
    [language, pushTransaction, showToast, xp]
  );

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        activeTab,
        setActiveTab,
        selectedCity,
        selectCity,
        selectedArea,
        selectArea,
        xp,
        cash,
        pendingCash,
        setPendingCash,
        totalEarnings,
        todayEarnings,
        streakDays,
        dailyBonusClaimed,
        checkedInDays,
        claimDailyBonus,
        appliedCollabIds,
        applyBrandCollab,
        redeemShoppingDeal,
        couponsCount,
        setCouponsCount,
        transactions,
        withdrawMoney,
        addXp,
        completedMissions,
        completeMission,
        completedDailyTaskIds,
        claimDailyTask,
        joinedChampionship,
        joinChampionship,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        markNotificationRead,
        dismissNotification,
        toast,
        showToast,
        // Reels
        reelsList,
        likedReelIds,
        toggleLikeReel,
        followedCreators,
        toggleFollowCreator,
        claimedReelXpIds,
        claimReelXp,
        reelCommentsMap,
        addReelComment,
        addUploadedReel,
        // Advertiser
        advertiserCampaigns,
        adBudgetRemaining,
        setAdBudgetRemaining,
        addCampaign,
        showCreateCampaignModal,
        setShowCreateCampaignModal,
        // Profile & Community
        userProfile,
        updateProfile,
        communityPosts,
        addCommunityPost,
        likedPostIds,
        toggleLikePost,
        blockedHandles,
        blockUser,
        postCommentsMap,
        addPostComment,
        isPrivateAccount,
        setIsPrivateAccount,
        showEditProfileModal,
        setShowEditProfileModal,
        activeCommentPostId,
        setActiveCommentPostId,
        // Shared Admin Panel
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
        // Modals
        showCityModal,
        setShowCityModal,
        showNotifications,
        setShowNotifications,
        activeCoupon,
        setActiveCoupon,
        activeMission,
        setActiveMission,
        activeQuizId,
        setActiveQuizId,
        activeCommentReelId,
        setActiveCommentReelId,
        showUploadReelModal,
        setShowUploadReelModal,
        showWithdrawModal,
        setShowWithdrawModal,
        showScanQrModal,
        setShowScanQrModal,
        redeemScannedQr,
        // 360° Marketplace, Vendors, Mini-Cinema & Opinion Battle
        selectedPackageForBooking,
        setSelectedPackageForBooking,
        bookComboPackage,
        selectedVendorForQuote,
        setSelectedVendorForQuote,
        vendorQuotes,
        submitVendorQuote,
        activeCinemaVideo,
        setActiveCinemaVideo,
        watchedCinemaIds,
        claimCinemaXp,
        votedBattles,
        battleVotes,
        castOpinionVote,
        showSponsorBattleModal,
        setShowSponsorBattleModal,
        submitBattleSponsorship,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
