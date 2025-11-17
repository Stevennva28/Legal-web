export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  category: Category;
  tags: string[];
  featuredImage: string;
  featuredImageAlt?: string;
  content: string;
  status: 'draft' | 'published';
  featured: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    canonical?: string;
  };
  author: Author;
  advanced?: {
    comments: boolean;
    showTOC: boolean;
    showShare: boolean;
    showRelated: boolean;
  };
  readingTime?: string;
  views?: number;
}

export interface Author {
  name: string;
  email?: string;
  avatar?: string;
  bio?: string;
}

export type Category = 'career' | 'skills' | 'education' | 'experience' | 'insights';

export interface CategoryInfo {
  value: Category;
  label: string;
  description: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  siteDescription: string;
  siteUrl: string;
  email: string;
  phone?: string;
  social: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
  };
  newsletter: {
    enabled: boolean;
    provider: 'mailchimp' | 'sendgrid' | 'resend';
    apiKey?: string;
  };
}

export interface SearchResult {
  item: Post;
  matches: any[];
  score?: number;
}

export interface ArchiveGroup {
  [year: number]: {
    [month: number]: Post[];
  };
}
