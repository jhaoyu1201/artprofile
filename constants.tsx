
import { Category, Project, NavItem, SiteContent } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label_zh: '作品展示 / WORK', label_en: 'PORTFOLIO', href: '#portfolio' },
  { label_zh: '關於昭宇 / INFO', label_en: 'ABOUT', href: '#about' },
  { label_zh: '聯絡諮詢 / CONTACT', label_en: 'CONTACT', href: '#contact' }
];

export const SITE_CONTENT: SiteContent = {
  metadata: {
    siteTitle_zh: '昭宇 JHAOYU YU | 個人作品集',
    siteTitle_en: 'JHAOYU YU | Art Portfolio',
    siteDescription_zh: '專注於賽博前衛與次世代角色設計的視覺藝術家。',
    siteDescription_en: 'Visual artist specializing in avant-garde cyberpunk and next-gen character design.'
  },
  header: { cta_zh: '諮詢合作', cta_en: 'Work with Me' },
  marquee: ['CONCEPT ARTIST', 'VISUAL STORYTELLER', 'NEXT-GEN CHARACTER DESIGN', 'CYBERPUNK AESTHETICS', 'OPEN FOR COMMISSIONS'],
  hero: {
    tagline_zh: '新生代視覺藝術家',
    tagline_en: 'New Generation Visual Artist',
    titleMain_zh: '昭宇',
    titleMain_en: 'JHAOYU',
    titleSub_zh: 'JHAOYU YU',
    titleSub_en: 'PORTFOLIO',
    description_zh: '專注於「賽博前衛」與「次世代角色」設計，打破視覺邊界，重塑數位藝術的無限可能。',
    description_en: 'Focusing on "Cyber-Avant-Garde" and "Next-Gen Character" design, breaking visual boundaries and reshaping the infinite possibilities of digital art.',
    primaryBtn_zh: '瀏覽作品', primaryBtn_en: 'View Works',
    secondaryBtn_zh: '聯繫昭宇', secondaryBtn_en: 'Contact Me',
    heroBackgroundImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
  },
  about: {
    titleMain_zh: '昭宇', titleMain_en: 'JHAOYU',
    titleSub_zh: 'JHAOYU YU', titleSub_en: 'YU JHAO YU',
    tagline_zh: '新生代視覺藝術家',
    tagline_en: 'New Generation Visual Artist',
    imageUrl: 'https://picsum.photos/id/1025/800/1000',
    descriptionP1_zh: '我是昭宇，一位生活在數位邊界的視覺創作者。我的作品旨在結合「硬核科幻」的冷峻感與「東方潮流」的靈魂。',
    descriptionP1_en: 'I am Jhaoyu, a visual creator living on the digital frontier. My work aims to combine the coldness of "Hardcore Sci-Fi" with the soul of "Oriental Trend".',
    descriptionP2_zh: '作為新生代繪師，我拒絕平庸。每一張草稿、每一筆上色，都是對傳統視覺語言的一次挑戰。',
    descriptionP2_en: 'As a new generation artist, I refuse mediocrity. Every sketch and every brushstroke is a challenge to traditional visual language.'
  },
  contact: {
    title_zh: '啟動連結', title_en: "Let's Connect",
    description_zh: '目前開放 2024 年度商業合作與私人委託諮詢',
    description_en: 'Currently open for 2024 commercial collaborations and private commissions.',
    ctaBtn_zh: '啟動專案洽談', ctaBtn_en: 'Start a Project',
    email: 'contact@jhaoyu.art',
    instagram: '@jhaoyu_yu',
    discord: 'JHAOYU#0000'
  },
  contactForm: {
    title_zh: '專案委託洽談', title_en: 'Project Inquiry',
    nameLabel_zh: '您的姓名', nameLabel_en: 'Your Name',
    emailLabel_zh: '電子信箱', emailLabel_en: 'Email Address',
    subjectLabel_zh: '諮詢主旨', subjectLabel_en: 'Subject',
    messageLabel_zh: '專案細節描述', messageLabel_en: 'Project Description',
    submitBtn_zh: '傳送諮詢需求', submitBtn_en: 'Send Inquiry',
    successMsg_zh: '感謝您的聯繫！我將會盡快回覆您。',
    successMsg_en: 'Thank you for reaching out! I will get back to you as soon as possible.'
  }
};

export const PROJECTS: Project[] = [
  {
    id: '01',
    title_zh: '脈衝霓虹 2077',
    title_en: 'Neon Pulse 2077',
    category: Category.ILLUSTRATION,
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200&auto=format&fit=crop',
    description_zh: '探索未來都市中霓虹閃爍的 loneliness，融合賽博龐克風格。',
    description_en: 'Exploring the loneliness of neon-lit future cities, blending cyberpunk aesthetics.',
    date: '2024.01',
    tags: ['Cyberpunk', 'Digital Art', 'Neon']
  },
  {
    id: '123',
    title_zh: '123',
    title_en: '123',
    category: Category.ILLUSTRATION,
    imageUrl: '/images/1767176114576_strawbunny.png',
    description_zh: '123',
    description_en: '',
    date: '2025.12',
    tags: []
  }
];
