export interface ServiceAreaConfig {
  name: string;
  zipCodes: string;
  etaMinutes?: number;
  insight: string;
  mapX: number;
  mapY: number;
  station?: string;
}

export interface ClientReview {
  author: string;
  area: string;
  service: string;
  quote: string;
  rating: number;
}

export interface GalleryPhotoSlot {
  src: string;
  title: string;
  caption: string;
}

export interface ClientPhotos {
  hero: string;
  about: string;
  clean: string;
  camera: string;
  alt?: Partial<Record<'hero' | 'about' | 'clean' | 'camera' | 'pumpout' | 'drainField', string>>;
  pumpout?: string;
  drainField?: string;
  gallery: GalleryPhotoSlot[];
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  googleBusiness?: string;
  yelp?: string;
}

export interface ClientConfig {
  demoMode: boolean;
  companyName: string;
  city: string;
  state: string;
  county: string;
  serviceAreas: ServiceAreaConfig[];
  phoneNumber: string;
  email: string;
  streetAddress: string;
  officeHours: string;
  emergencyHours: string;
  timezone: string;
  yearsInBusiness?: string;
  foundedYear?: string;
  googleRating?: string;
  reviewCount?: string;
  googleReviewsUrl?: string;
  tanksPumped?: string;
  crewCount?: string;
  avgEmergencyEtaMinutes?: number;
  licenseNumber?: string;
  insuranceCoverage?: string;
  founderName?: string;
  complianceBadges?: string[];
  paymentMethods?: string[];
  enabledServices?: import('@/lib/septicLogic').ServiceId[];
  guarantees?: string[];
  serviceWarranties?: Partial<Record<import('@/lib/septicLogic').ServiceId, string>>;
  maintenancePlan?: { title: string; priceText: string; bullets: string[] };
  faqs?: { question: string; answer: string }[];
  socialLinks?: SocialLinks;
  stateNote?: string;
  reviews: ClientReview[];
  photos: ClientPhotos;
}

export declare const clientConfig: ClientConfig;
export default clientConfig;
