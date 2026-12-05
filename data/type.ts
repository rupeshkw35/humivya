export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
}

export interface HeaderVariantData {
  logoText: string;
  logoImage?: string;
  logoHref: string;
  links: NavLink[];
  button: string;
  buttonHref: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeaderSection {
  variants: {
    AbegChopHeader1: HeaderVariantData;
  };
}

export interface HeroGalleryItem {
  image: string;
  imageAlt: string;
  height: "tall" | "short";
  caption?: string;
  overlay?: string;
}

export interface HeroVariantData {
  badgeText: string;
  avatars: string[];
  headingLine1: string;
  headingLine2: string;
  descriptionLine1: string;
  descriptionLine2: string;
  primaryButton: string;
  primaryButtonHref: string;
  secondaryButton: string;
  secondaryButtonHref: string;
  gallery: HeroGalleryItem[];
}

export interface HeroSection {
  variants: {
    AbegChopHero1: HeroVariantData;
  };
}

export interface ImpactStat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ImpactPartner {
  name: string;
  icon: string;
}

export interface ImpactVariantData {
  quote: string;
  avatars: string[];
  rating: number;
  ratingLabel: string;
  metricsTitle: string;
  metricsDescription: string;
  stats: ImpactStat[];
  partners: ImpactPartner[];
}

export interface ImpactSection {
  variants: {
    AbegChopImpact1: ImpactVariantData;
  };
}

export type AboutIcon = "basket" | "truck" | "handshake";

export interface AboutValue {
  icon: AboutIcon;
  title: string;
  description: string;
}

export interface AboutVariantData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  values: AboutValue[];
  primaryButton: string;
  primaryButtonHref: string;
  secondaryButton: string;
  secondaryButtonHref: string;
  mainImage: string;
  mainImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badgeValue: number;
  badgeSuffix?: string;
  badgeLabel: string;
}

export interface AboutSection {
  variants: {
    AbegChopAbout1: AboutVariantData;
  };
}

export interface SiteSections {
  Header: HeaderSection;
  Hero: HeroSection;
  Impact: ImpactSection;
  About: AboutSection;
}

export interface SiteMetadata {
  title: string;
  description: string;
}

export interface AbegChopSiteData {
  metadata: SiteMetadata;
  sections: SiteSections;
}

export interface ContentData {
  AbegChop: AbegChopSiteData;
}

// 1) Add these types to type.ts

export type GallerySize = "square" | "tall" | "wide" | "feature";

export interface GalleryItem {
  image: string;
  imageAlt: string;
  category: string;
  size: GallerySize;
  caption: string;
}

export interface GalleryVariantData {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  filterLabel: string;
  allLabel: string;
  categories: string[];
  openLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: GalleryItem[];
  ctaText: string;
  button: string;
  buttonHref: string;
}

export interface GallerySection {
  variants: {
    AbegChopGallery1: GalleryVariantData;
  };
}

export interface ReviewsItem {
  name: string;
  role: string;
  category: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
  mealsShared?: string;
}

export interface ReviewsVariantData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  rating: number;
  ratingLabel: string;
  filterLabel: string;
  allLabel: string;
  categories: string[];
  items: ReviewsItem[];
  ctaText: string;
  button: string;
  buttonHref: string;
}

export interface ReviewsSection {
  variants: {
    AbegChopReviews1: ReviewsVariantData;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface FaqVariantData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  filterLabel: string;
  allLabel: string;
  categories: string[];
  items: FaqItem[];
  supportTitle: string;
  supportDescription: string;
  button: string;
  buttonHref: string;
}

export interface FaqSection {
  variants: {
    AbegChopFaq1: FaqVariantData;
  };
}

export type ContactChannelIcon = "mail" | "phone" | "mapPin" | "clock";

export interface ContactChannel {
  icon: ContactChannelIcon;
  label: string;
  value: string;
  href?: string;
}

export interface ContactVariantData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  channels: ContactChannel[];
  formTitle: string;
  formSubtitle: string;
  topicLabel: string;
  topics: string[];
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  locationLabel: string;
  locationPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitButton: string;
  successTitle: string;
  successDescription: string;
  resetButton: string;
}

export interface ContactSection {
  variants: {
    AbegChopContact1: ContactVariantData;
  };
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export type FooterSocialIcon = "instagram" | "twitter" | "facebook" | "linkedin";

export interface FooterSocialLink {
  name: string;
  href: string;
  icon: FooterSocialIcon;
}

export interface FooterVariantData {
  logoText: string;
  logoImage?: string;
  logoHref: string;
  tagline: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  newsletterSuccess: string;
  columns: FooterColumn[];
  socials: FooterSocialLink[];
  copyright: string;
  poweredByPrefix: string;
  poweredByName: string;
  poweredByHref: string;
  legalLinks: FooterLink[];
}

export interface FooterSection {
  variants: {
    AbegChopFooter1: FooterVariantData;
  };
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: CaseStudyMetric[];
}

export interface CaseStudyVariantData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  readMoreLabel: string;
  closeLabel: string;
  challengeLabel: string;
  solutionLabel: string;
  ctaLabel: string;
  ctaHref: string;
  items: CaseStudyItem[];
}

export interface CaseStudySection {
  variants: {
    AbegChopCaseStudy1: CaseStudyVariantData;
  };
}

// 2) Update SiteSections to include Gallery, Reviews, Faq, Contact, Footer, and CaseStudy

export interface SiteSections {
  Header: HeaderSection;
  Hero: HeroSection;
  Impact: ImpactSection;
  About: AboutSection;
  Gallery: GallerySection;
  Reviews: ReviewsSection;
  Faq: FaqSection;
  Contact: ContactSection;
  Footer: FooterSection;
  CaseStudy: CaseStudySection;
}