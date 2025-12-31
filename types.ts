
export enum Category {
  ILLUSTRATION = '插畫',
  CONCEPT_ART = '概念設計',
  CHARACTER = '角色創作',
  MOTION = '動態影像',
  SKETCH = '速寫/習作'
}

export interface Project {
  id: string;
  title_zh: string;
  title_en: string;
  category: Category;
  imageUrl: string;
  description_zh: string;
  description_en: string;
  date: string;
  tags: string[];
}

export interface NavItem {
  label_zh: string;
  label_en: string;
  href: string;
}

export interface SiteContent {
  metadata: {
    siteTitle_zh: string;
    siteTitle_en: string;
    siteDescription_zh: string;
    siteDescription_en: string;
  };
  header: {
    cta_zh: string;
    cta_en: string;
  };
  marquee: string[];
  hero: {
    tagline_zh: string;
    tagline_en: string;
    titleMain_zh: string;
    titleMain_en: string;
    titleSub_zh: string;
    titleSub_en: string;
    description_zh: string;
    description_en: string;
    primaryBtn_zh: string;
    primaryBtn_en: string;
    secondaryBtn_zh: string;
    secondaryBtn_en: string;
    heroBackgroundImageUrl: string;
  };
  about: {
    titleMain_zh: string;
    titleMain_en: string;
    titleSub_zh: string;
    titleSub_en: string;
    tagline_zh: string;
    tagline_en: string;
    imageUrl: string;
    descriptionP1_zh: string;
    descriptionP1_en: string;
    descriptionP2_zh: string;
    descriptionP2_en: string;
  };
  contact: {
    title_zh: string;
    title_en: string;
    description_zh: string;
    description_en: string;
    ctaBtn_zh: string;
    ctaBtn_en: string;
    email: string;
    instagram: string;
    discord: string;
  };
  contactForm: {
    title_zh: string;
    title_en: string;
    nameLabel_zh: string;
    nameLabel_en: string;
    emailLabel_zh: string;
    emailLabel_en: string;
    subjectLabel_zh: string;
    subjectLabel_en: string;
    messageLabel_zh: string;
    messageLabel_en: string;
    submitBtn_zh: string;
    submitBtn_en: string;
    successMsg_zh: string;
    successMsg_en: string;
  };
}
