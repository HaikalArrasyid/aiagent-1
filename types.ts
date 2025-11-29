export enum ViewState {
  LANDING = 'LANDING',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  DASHBOARD = 'DASHBOARD'
}

export enum DashboardView {
  OVERVIEW = 'OVERVIEW',
  BRAND = 'BRAND',
  KNOWLEDGE = 'KNOWLEDGE',
  WEEKLY = 'WEEKLY',
  CAMPAIGN = 'CAMPAIGN',
  CALENDAR = 'CALENDAR',
  ANALYTICS = 'ANALYTICS',
  SETTINGS = 'SETTINGS'
}

export type ContentType = 'Reels' | 'Post' | 'Story';
export type KnowledgeType = 'FAQ' | 'Product' | 'Note';
export type ContentStatus = 'Draft' | 'Approved';

export interface BrandProfile {
  id: string;
  name: string;
  category: string;
  tone: string;
  targetAudience: string;
  description: string;
  voiceSummary?: string;
  keywords?: string[];
  samples?: string;
}

export interface ContentItem {
  id: string;
  day: string;
  type: ContentType;
  title: string;
  caption: string;
  visualPrompt: string;
  status: ContentStatus;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  type: KnowledgeType;
  content: string;
  date: string;
}

export interface Campaign {
  id: string;
  name: string;
  duration: number;
  product: string;
  content: ContentItem[];
}

// AI Response Interfaces
export interface BrandAnalysisResponse {
  summary: string;
  keywords: string[];
}

export interface WeeklyContentResponseItem {
  day: string;
  type: ContentType;
  title: string;
  caption: string;
  visualPrompt: string;
}