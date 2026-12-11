export type Locale = 'en' | 'ar';

export type AppView = 'overview' | 'tools' | 'resources' | 'admin' | 'deploy';

export type ToolId =
  | 'business-name'
  | 'product-description'
  | 'social-caption'
  | 'hashtag-generator'
  | 'content-planner'
  | 'ad-headline'
  | 'video-script';

export type ToolCategory = 'naming' | 'copywriting' | 'social' | 'planning';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ToolConfig {
  id: ToolId;
  category: ToolCategory;
  enabled: boolean;
  featured: boolean;
  name: LocalizedText;
  description: LocalizedText;
  customPrefixes: string[];
  customSuffixes: string[];
  customCtas: {
    en: string[];
    ar: string[];
  };
}

export type MonetizationModel = 'free-sample' | 'one-time' | 'subscription-roadmap';
export type PackStatus = 'template-preview' | 'external-link' | 'coming-soon';

export interface ContentPack {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  formatLabel: LocalizedText;
  itemsCount: number;
  monetizationModel: MonetizationModel;
  priceLabel: LocalizedText;
  status: PackStatus;
  externalUrl: string;
  includedTemplates: {
    en: string[];
    ar: string[];
  };
  sampleContent: LocalizedText;
}

export interface AIProviderConfig {
  mode: 'local-only' | 'serverless-proxy';
  providerLabel: string;
  endpointUrl: string;
  modelHint: string;
}

export interface StudioConfig {
  brandName: string;
  tagline: LocalizedText;
  tools: Record<ToolId, ToolConfig>;
  packs: ContentPack[];
  aiProvider: AIProviderConfig;
}

export interface OutputBlock {
  heading: string;
  content: string;
  meta?: string;
}

export interface GenerationResult {
  title: string;
  blocks: OutputBlock[];
  rawText: string;
  csvRows?: string[][];
  engineUsed: 'local-template' | 'remote-ai';
  note?: string;
}
