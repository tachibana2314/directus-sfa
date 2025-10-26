export interface SiteSettings {
  id: number;
  site_name: string;
  site_tagline?: string;
  site_logo?: string;
  site_favicon?: string;
  contact_email?: string;
  contact_phone?: string;
  company_address?: string;
  business_hours?: string;
  social_facebook?: string;
  social_twitter?: string;
  social_linkedin?: string;
  social_instagram?: string;
  google_analytics_id?: string;
  meta_description?: string;
  meta_keywords?: string;
}

export interface Page {
  id: number;
  status: 'draft' | 'published' | 'archived';
  title: string;
  slug: string;
  template?: string;
  hero_image?: string;
  hero_title?: string;
  hero_subtitle?: string;
  content: string;
  excerpt?: string;
  meta_title?: string;
  meta_description?: string;
  featured: boolean;
  published_date?: string;
  date_created?: string;
  date_updated?: string;
}

export interface NavigationItem {
  id: number;
  sort?: number;
  title: string;
  url: string;
  page_id?: number;
  parent_id?: number;
  location: 'header' | 'footer' | 'mobile';
  target: '_self' | '_blank';
  is_active: boolean;
}

export interface Article {
  id: number;
  status: 'draft' | 'published' | 'archived';
  title: string;
  slug: string;
  category?: string;
  featured_image?: string;
  excerpt?: string;
  content: string;
  author?: string;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
  featured: boolean;
  published_date?: string;
  date_created?: string;
  date_updated?: string;
}

export interface FAQ {
  id: number;
  sort?: number;
  category?: string;
  question: string;
  answer: string;
  is_active: boolean;
  date_created?: string;
  date_updated?: string;
}

