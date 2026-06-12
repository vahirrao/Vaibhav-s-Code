export interface Lead {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  industry: string;
  websiteUrl?: string;
  marketingBudget: string;
  servicesRequired: string[];
  createdAt: string;
}

export interface AuditRequest {
  businessName: string;
  industry: string;
  websiteUrl: string;
}

export interface AuditResponse {
  websiteScore: number;
  seoScore: number;
  marketingScore: number;
  competitorInsights: string[];
  growthOpportunities: string[];
  aiRecommendations: string[];
  summary: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  service?: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  category: 'web' | 'mobile' | 'ai' | 'marketing' | 'seo' | 'social' | 'branding' | 'leads';
  description: string;
  benefits: string[];
}

export interface AddOnServiceDetail {
  name: string;
  price: string;
  type: 'one-time' | 'monthly';
}
