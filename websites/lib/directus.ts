// Directus API設定
// サーバーサイド（SSR）：Docker内部URL
// クライアントサイド（ブラウザ）：外部アクセス可能なURL
const DIRECTUS_URL = typeof window === 'undefined'
  ? (process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://directus:8055')
  : (process.env.NEXT_PUBLIC_DIRECTUS_EXTERNAL_URL || 'http://localhost:8056');

interface DirectusPage {
  id: number;
  title: string;
  slug: string;
  content: string;
  hero_title?: string;
  hero_subtitle?: string;
  hero_image?: string;
  excerpt?: string;
  status: string;
}

interface DirectusArticle {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  publish_date?: string;
  status: string;
}

interface DirectusSiteSettings {
  id: number;
  site_name: string;
  site_description?: string;
  logo?: string;
  contact_email?: string;
  contact_phone?: string;
  social_twitter?: string;
  social_facebook?: string;
  social_linkedin?: string;
  footer_text?: string;
}

interface DirectusNavigation {
  id: number;
  label: string;
  url: string;
  is_external: boolean;
  parent_id?: number;
  sort?: number;
}

// ページ一覧取得
export async function getPages(): Promise<DirectusPage[]> {
  try {
    const res = await fetch(`${DIRECTUS_URL}/items/pages?filter[status][_eq]=published&sort=sort`, {
      next: { revalidate: 60 },
    });
    
    if (!res.ok) {
      console.error('Failed to fetch pages:', res.status);
      return [];
    }
    
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching pages:', error);
    return [];
  }
}

// 単一ページ取得
export async function getPage(slug: string): Promise<DirectusPage | null> {
  try {
    const res = await fetch(
      `${DIRECTUS_URL}/items/pages?filter[slug][_eq]=${slug}&filter[status][_eq]=published&limit=1`,
      { next: { revalidate: 60 } }
    );
    
    if (!res.ok) {
      console.error('Failed to fetch page:', res.status);
      return null;
    }
    
    const data = await res.json();
    return data.data?.[0] || null;
  } catch (error) {
    console.error('Error fetching page:', error);
    return null;
  }
}

// 記事一覧取得
export async function getArticles(): Promise<DirectusArticle[]> {
  try {
    const res = await fetch(
      `${DIRECTUS_URL}/items/articles?filter[status][_eq]=published&sort=-publish_date`,
      { next: { revalidate: 60 } }
    );
    
    if (!res.ok) {
      console.error('Failed to fetch articles:', res.status);
      return [];
    }
    
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
}

// 単一記事取得
export async function getArticle(slug: string): Promise<DirectusArticle | null> {
  try {
    const res = await fetch(
      `${DIRECTUS_URL}/items/articles?filter[slug][_eq]=${slug}&filter[status][_eq]=published&limit=1`,
      { next: { revalidate: 60 } }
    );
    
    if (!res.ok) {
      console.error('Failed to fetch article:', res.status);
      return null;
    }
    
    const data = await res.json();
    return data.data?.[0] || null;
  } catch (error) {
    console.error('Error fetching article:', error);
    return null;
  }
}

// サイト設定取得
export async function getSiteSettings(): Promise<DirectusSiteSettings | null> {
  try {
    const res = await fetch(`${DIRECTUS_URL}/items/site_settings/1`, {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) {
      console.error('Failed to fetch site settings:', res.status);
      return null;
    }
    
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return null;
  }
}

// ナビゲーション取得
export async function getNavigation(): Promise<DirectusNavigation[]> {
  try {
    const res = await fetch(`${DIRECTUS_URL}/items/navigation?sort=sort`, {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) {
      console.error('Failed to fetch navigation:', res.status);
      return [];
    }
    
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching navigation:', error);
    return [];
  }
}
