import reelFood from '../assets/reel_food.jpg';
import reelCricket from '../assets/reel_cricket.jpg';
import reelCafe from '../assets/reel_cafe.jpg';
import reelTech from '../assets/reel_tech.jpg';
import reelTalent from '../assets/reel_talent.jpg';

export const COMMUNITY_GROUPS = [
  { id: 'all', key: 'all' },
  { id: 'indore', key: 'indore' },
  { id: 'gamers', key: 'gamers' },
  { id: 'cricket', key: 'cricket' },
  { id: 'deals', key: 'deals' },
  { id: 'creators', key: 'creators' },
];

export const POST_TAGS = [
  { id: 'Indore', group: 'indore', label: 'Indore' },
  { id: 'Bhopal', group: 'indore', label: 'Bhopal' },
  { id: 'Cricket', group: 'cricket', label: 'Cricket' },
  { id: 'Tech', group: 'gamers', label: 'Tech' },
  { id: 'Offers', group: 'deals', label: 'Offers' },
];

export const POST_PHOTO_PRESETS = [
  { id: 'pp1', label: 'Sarafa Food', image: reelFood },
  { id: 'pp2', label: 'Cricket', image: reelCricket },
  { id: 'pp3', label: '56 Dukan Café', image: reelCafe },
  { id: 'pp4', label: 'Tech Setup', image: reelTech },
  { id: 'pp5', label: 'Music Vibe', image: reelTalent },
];

export const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'cp-1',
    author: 'Neha Agarwal',
    handle: '@indorefoodie',
    initials: 'NA',
    avatarBg: 'from-emerald-500 to-teal-700',
    city: 'Indore',
    group: 'deals',
    tag: 'Offers',
    time: '18m ago',
    text: 'Just redeemed the 20% OFF QR Coupon at Apna Sweets Vijay Nagar! Super smooth billing scan and fresh garadu + jalebi 🔥😋',
    textHi: 'अभी अपना स्वीट्स विजय नगर में 20% छूट वाला QR कूपन रिडीम किया! तुरंत स्कैन हो गया और गरमागरम जलेबी मिली 🔥😋',
    image: reelFood,
    likes: 48,
    isMine: false,
  },
  {
    id: 'cp-2',
    author: 'Rohit Malviya',
    handle: '@rohit_plays',
    initials: 'RM',
    avatarBg: 'from-amber-400 to-orange-600',
    city: 'Indore',
    group: 'cricket',
    tag: 'Cricket',
    time: '1h ago',
    text: 'Scored 5/5 in today’s AdMitra Cricket Quiz! Anyone from Indore or Bhopal beating my streak? Drop your score below 🏏',
    textHi: 'आज के AdMitra क्रिकेट क्विज़ में 5/5 स्कोर किया! इंदौर या भोपाल से कोई चैलेंज करेगा? अपना स्कोर कमेंट करें 🏏',
    image: reelCricket,
    likes: 63,
    isMine: false,
  },
  {
    id: 'cp-3',
    author: 'Aarav Patidar',
    handle: '@indore_user',
    initials: 'AP',
    avatarBg: 'from-brand-light to-gold',
    city: 'Indore',
    group: 'indore',
    tag: 'Indore',
    time: '3h ago',
    text: 'Weekend evening at 56 Dukan! Found an awesome flat ₹100 OFF coupon on cold coffee right inside the Local Offers tab ☕✨',
    textHi: 'वीकेंड की शाम 56 दुकान पर! लोकल ऑफर्स टैब में कोल्ड कॉफ़ी पर ₹100 छूट का शानदार कूपन मिला ☕✨',
    image: reelCafe,
    likes: 34,
    isMine: true,
  },
  {
    id: 'cp-4',
    author: 'Siddharth Nair',
    handle: '@mp_tech_guru',
    initials: 'SN',
    avatarBg: 'from-violet-600 to-indigo-700',
    city: 'Bhopal',
    group: 'gamers',
    tag: 'Tech',
    time: '5h ago',
    text: 'Pro tip for MP students: Complete 2 sponsored missions + 1 quiz daily to unlock Silver Cashback faster without spending a rupee!',
    textHi: 'म.प्र. के छात्रों के लिए टिप: रोज़ 2 स्पॉन्सर्ड मिशन और 1 क्विज़ पूरा करके जल्दी सिल्वर कैशबैक अनलॉक करें!',
    image: null,
    likes: 81,
    isMine: false,
  },
];

export const INITIAL_POST_COMMENTS = {
  'cp-1': [
    { id: 'pc1', user: '@poha_express', text: 'Garadu season is the best! Heading there tonight.', time: '10m' },
    { id: 'pc2', user: '@kriti_v', text: 'Thanks for confirming the QR works smoothly!', time: '5m' },
  ],
  'cp-2': [
    { id: 'pc3', user: '@rohan_bpl', text: 'Got 4/5! That Holkar Stadium question saved me 😄', time: '42m' },
  ],
  'cp-3': [
    { id: 'pc4', user: '@kavya.explores', text: 'Best spot at 56 Dukan hands down!', time: '2h' },
  ],
  'cp-4': [
    { id: 'pc5', user: '@ananya_jbp', text: 'Already at Level 4 following this tip 🙌', time: '3h' },
  ],
};

export const SAVED_COUPONS = [
  {
    id: 'sc-1',
    shop: 'Apna Sweets',
    area: 'Vijay Nagar, Indore',
    category: 'Sweets & Snacks',
    categoryHi: 'मिठाई और स्नैक्स',
    discount: '20%',
    headline: '20% OFF on Namkeen & Chaat',
    headlineHi: 'नमकीन और चाट पर 20% छूट',
    validTill: '31 Dec',
    code: 'INDOREAPNA20',
    emoji: '🍮',
  },
  {
    id: 'sc-2',
    shop: 'Chappan Chai & Café',
    area: '56 Dukan, Indore',
    category: 'Café & Shakes',
    categoryHi: 'कैफे और शेक्स',
    discount: '₹100',
    headline: 'Flat ₹100 OFF on orders above ₹399',
    headlineHi: '₹399 से ऊपर के ऑर्डर पर ₹100 छूट',
    validTill: '5 Jan',
    code: 'CHAPPAN100',
    emoji: '☕',
  },
  {
    id: 'sc-3',
    shop: 'Malwa Trendz Studio',
    area: 'Treasure Island Mall',
    category: 'Fashion & Wear',
    categoryHi: 'फैशन और कपड़े',
    discount: '30%',
    headline: '30% OFF on Winter Jackets & Hoodies',
    headlineHi: 'विंटर जैकेट और हुडी पर 30% छूट',
    validTill: '10 Jan',
    code: 'MALWA30',
    emoji: '🧥',
  },
];
