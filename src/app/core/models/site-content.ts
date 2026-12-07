export type IconName =
  | 'arrow-right'
  | 'award'
  | 'boxes'
  | 'check'
  | 'chevron-left'
  | 'chevron-right'
  | 'clipboard'
  | 'clock'
  | 'external'
  | 'eye'
  | 'file'
  | 'globe'
  | 'heart'
  | 'lock'
  | 'mail'
  | 'map-pin'
  | 'phone'
  | 'plane'
  | 'refresh'
  | 'scale'
  | 'search'
  | 'share'
  | 'ship'
  | 'shield'
  | 'swap'
  | 'target'
  | 'train'
  | 'truck'
  | 'users'
  | 'warehouse'
  | 'x';

export interface Breadcrumb {
  label: string;
  link?: string;
}

export interface ServiceCardData {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  link: string;
  fragment?: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  image: string;
  imageAlt: string;
  offerings: string[];
  benefits: string[];
  quoteService: string;
}

export interface TransportMode {
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: IconName;
  fragment: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

export interface GalleryImage {
  id: string;
  alt: string;
  label: string;
}

export interface Partner {
  name: string;
  logoUrl: string;
  url?: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  author: string;
}
