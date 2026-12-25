export type CategoryId =
  | 'coques'
  | 'protection'
  | 'charge'
  | 'smartwatch'
  | 'audio'
  | 'auto'
  | 'bag-wallet';

export type CaseSeries = '18' | '17' | '16' | '15';

export type ArtVariant =
  | 'case-burgundy'
  | 'case-orange'
  | 'case-brown'
  | 'case-blue'
  | 'case-striped'
  | 'earbuds-noir'
  | 'earbuds-blanc'
  | 'earbuds-r70'
  | 'earbuds-c30'
  | 'cat-protection'
  | 'cat-charge'
  | 'cat-smartwatch'
  | 'cat-auto'
  | 'cat-bag';

export interface Product {
  id: string;
  name: string;
  shortLabel?: string;
  category: CategoryId;
  series?: CaseSeries;
  priceDh: number;
  image?: string;
  art: ArtVariant;
  description: string;
  options: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  specs: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  subtitle: string;
  image?: string;
  art: ArtVariant;
}

export interface CartItem {
  lineId: string;
  productId: string;
  name: string;
  priceDh: number;
  option: string;
  quantity: number;
  image?: string;
  art: ArtVariant;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  city: string;
  address: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: CartItem[];
  subtotalDh: number;
  shippingDh: number;
  totalDh: number;
  createdAt: string;
}

export interface StoreLocation {
  id: string;
  city: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
}

export interface BioLinkDescriptions {
  nouveautes: string;
  coques: string;
  audio: string;
  whatsapp: string;
  magasins: string;
  visiter: string;
}

export interface BioAiSuggestion {
  welcomeTitle: string;
  welcomeSubtitle: string;
  bioAbout: string;
  instagramBio: string;
  linkDescriptions: BioLinkDescriptions;
  tips: string[];
}

export interface SiteConfig {
  brandName: string;
  logoUrl: string | null;
  logoShape: 'auto' | 'rounded' | 'circle';
  welcomeTitle: string;
  welcomeSubtitle: string;
  bioAbout: string;
  instagramBio: string;
  bioLinkDescriptions: BioLinkDescriptions;
  websiteLabel: string;
  announcements: string[];
  whatsappNumber: string;
  contactEmail: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  freeShippingThresholdDh: number;
  standardShippingDh: number;
  newsletterText: string;
  helpNote: string;
  infoText: string;
  aboutText: string;
  copyrightText: string;
  stores: StoreLocation[];
}

export type ViewMode = 'store' | 'bio';

export type InfoModalType = 'confidentialite' | 'conditions' | 'cookies' | null;

export type AdminTab = 'brand' | 'products' | 'bio' | 'contact' | 'stores' | 'security';
