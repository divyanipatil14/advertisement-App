import reelFood from '../assets/reel_food.jpg';
import reelCricket from '../assets/reel_cricket.jpg';
import reelTech from '../assets/reel_tech.jpg';
import reelCafe from '../assets/reel_cafe.jpg';

export const AD_TYPES = [
  { id: 'photo', label: 'Photo Ad', labelHi: 'फ़ोटो एड', icon: 'Image' },
  { id: 'video', label: 'Video Ad', labelHi: 'वीडियो एड', icon: 'Video' },
  { id: 'text', label: 'Text Ad', labelHi: 'टेक्स्ट एड', icon: 'FileText' },
  { id: 'qr', label: 'Local Shop Offer (QR)', labelHi: 'लोकल QR ऑफर', icon: 'QrCode' },
  { id: 'quiz', label: 'Sponsored Quiz', labelHi: 'स्पॉन्सर्ड क्विज़', icon: 'HelpCircle' },
  { id: 'listing', label: 'Featured Listing', labelHi: 'फीचर्ड लिस्टिंग', icon: 'Store' },
];

export const TARGET_STATES = [
  {
    id: 'mp',
    name: 'Madhya Pradesh',
    nameHi: 'मध्य प्रदेश',
    cities: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur'],
  },
  {
    id: 'rj',
    name: 'Rajasthan',
    nameHi: 'राजस्थान',
    cities: ['Jaipur', 'Udaipur', 'Kota'],
  },
  {
    id: 'mh',
    name: 'Maharashtra',
    nameHi: 'महाराष्ट्र',
    cities: ['Pune', 'Nagpur', 'Nashik'],
  },
];

export const AUDIENCE_CATEGORIES = [
  { id: 'students', label: 'Students', labelHi: 'छात्र' },
  { id: 'gamers', label: 'Gamers', labelHi: 'गेमर्स' },
  { id: 'shoppers', label: 'Shoppers', labelHi: 'शॉपर्स' },
  { id: 'families', label: 'Local Families', labelHi: 'लोकल परिवार' },
];

export const CAMPAIGN_DURATIONS = [
  { id: '3d', label: '3 Days', labelHi: '3 दिन' },
  { id: '7d', label: '7 Days', labelHi: '7 दिन' },
  { id: '14d', label: '14 Days', labelHi: '14 दिन' },
  { id: '30d', label: '30 Days', labelHi: '30 दिन' },
];

export const SAMPLE_CREATIVES = [
  { id: 'sc1', label: 'Cafe Offer', image: reelCafe },
  { id: 'sc2', label: 'Food Deal', image: reelFood },
  { id: 'sc3', label: 'Tech Ad', image: reelTech },
  { id: 'sc4', label: 'Sports Quiz', image: reelCricket },
];

export const INITIAL_CAMPAIGNS = [
  {
    id: 'CMP-101',
    name: 'Chappan Cold Coffee Launch',
    nameHi: '56 दुकान कोल्ड कॉफी लॉन्च',
    adType: 'Local Shop Offer (QR)',
    adTypeHi: 'लोकल QR ऑफर',
    city: 'Indore',
    budget: 5000,
    budgetSpent: 3200,
    verifiedViews: 8420,
    clicks: 615,
    qrRedeemed: 128,
    status: 'Active',
    duration: '7 Days',
  },
  {
    id: 'CMP-102',
    name: 'Indore Cricket Trivia Cup',
    nameHi: 'इंदौर क्रिकेट ट्रिविया कप',
    adType: 'Sponsored Quiz',
    adTypeHi: 'स्पॉन्सर्ड क्विज़',
    city: 'Indore',
    budget: 4000,
    budgetSpent: 2800,
    verifiedViews: 6180,
    clicks: 420,
    qrRedeemed: 0,
    status: 'Active',
    duration: '14 Days',
  },
  {
    id: 'CMP-103',
    name: 'Winter Hoodie Flash Sale',
    nameHi: 'विंटर हुडी फ्लैश सेल',
    adType: 'Video Ad',
    adTypeHi: 'वीडियो एड',
    city: 'Bhopal',
    budget: 3500,
    budgetSpent: 1950,
    verifiedViews: 3850,
    clicks: 205,
    qrRedeemed: 46,
    status: 'Active',
    duration: '7 Days',
  },
  {
    id: 'CMP-104',
    name: 'Diwali Sweets Combo Banner',
    nameHi: 'स्वीट्स कॉम्बो बैनर',
    adType: 'Photo Ad',
    adTypeHi: 'फ़ोटो एड',
    city: 'Gwalior',
    budget: 2000,
    budgetSpent: 0,
    verifiedViews: 0,
    clicks: 0,
    qrRedeemed: 0,
    status: 'Pending Approval',
    duration: '7 Days',
  },
  {
    id: 'CMP-105',
    name: 'Student Tech Earbuds Drop',
    nameHi: 'स्टूडेंट टेक ईयरबड्स ऑफर',
    adType: 'Featured Listing',
    adTypeHi: 'फीचर्ड लिस्टिंग',
    city: 'Jabalpur',
    budget: 3000,
    budgetSpent: 3000,
    verifiedViews: 9120,
    clicks: 740,
    qrRedeemed: 89,
    status: 'Completed',
    duration: '14 Days',
  },
];

export const PERFORMANCE_7_DAYS = [
  { day: 'Mon', dayHi: 'सोम', views: 1950, clicks: 132 },
  { day: 'Tue', dayHi: 'मंगल', views: 2480, clicks: 174 },
  { day: 'Wed', dayHi: 'बुध', views: 2210, clicks: 158 },
  { day: 'Thu', dayHi: 'गुरु', views: 2890, clicks: 196 },
  { day: 'Fri', dayHi: 'शुक्र', views: 3240, clicks: 228 },
  { day: 'Sat', dayHi: 'शनि', views: 3050, clicks: 210 },
  { day: 'Sun', dayHi: 'रवि', views: 2630, clicks: 142 },
];

export const SHOP_QR_OFFER = {
  shopName: 'Chappan Chai & Café',
  area: '56 Dukan, Indore',
  code: 'CHAPPAN100',
  offer: 'Flat ₹100 OFF on orders above ₹399',
  offerHi: '₹399 से ऊपर के ऑर्डर पर ₹100 छूट',
  totalScans: 342,
  totalRedeemed: 128,
  validTill: '5 Jan 2027',
};
