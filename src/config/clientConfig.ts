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
  // Demo / Preview Mode
  demoMode: boolean;

  // Required Core Identity & Contact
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

  // Optional Trust, Stats & Local Context (leave empty to hide automatically)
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

  // Reviews & Photos
  reviews: ClientReview[];
  photos: ClientPhotos;
}

/**
 * ============================================================================
 * CLIENT CUSTOMIZATION CONFIGURATION (SINGLE FILE REBRANDING)
 * ============================================================================
 * Edit ONLY this file and drop client photos into /public/images/ to rebrand
 * the entire multi-page website for any local US septic & wastewater company.
 * Leave any optional field empty ("", undefined, or []) to hide that UI block.
 */
export const clientConfig: ClientConfig = {
  demoMode: true,

  // Required Core Identity
  companyName: 'Ocala Premier Septic & Drain',
  city: 'Ocala, FL',
  state: 'Florida',
  county: 'Marion County',

  // TODO: Verify exact ZIP codes, ETAs, and coverage boundaries with client before launch
  serviceAreas: [
    {
      name: 'Ocala',
      zipCodes: '34470, 34471, 34474, 34476, 34480',
      insight:
        'Full residential and commercial septic service across central neighborhoods, equestrian estates, and newer subdivisions.',
      mapX: 50,
      mapY: 42,
    },
    {
      name: 'Belleview',
      zipCodes: '34420, 34421',
      insight:
        'Routine tank pumping, riser installations, and drain field troubleshooting for residential lots along the US-441 corridor.',
      mapX: 56,
      mapY: 60,
    },
    {
      name: 'Silver Springs',
      zipCodes: '34488, 34489',
      insight:
        'Preventive septic maintenance, camera scoping, and inspection reports for properties along SR-40 and surrounding neighborhoods.',
      mapX: 74,
      mapY: 36,
    },
    {
      name: 'Dunnellon',
      zipCodes: '34431, 34432, 34433',
      insight:
        'Extended-reach vacuum pumping, lift-station service, and real estate septic inspections for rural and river-corridor properties.',
      mapX: 22,
      mapY: 54,
    },
    {
      name: 'Summerfield',
      // TODO: Verify Summerfield Marion County ZIP codes (34491, 34492) with client before launch
      zipCodes: '34491, 34492',
      insight:
        'Residential septic service throughout southern Marion County communities.',
      mapX: 52,
      mapY: 76,
    },
    {
      name: 'The Villages',
      zipCodes: '32159, 32162, 32163',
      insight:
        'Septic service for surrounding residential properties.',
      mapX: 68,
      mapY: 84,
    },
  ],

  // Required Contact & Hours
  phoneNumber: '(352) 555-0194',
  email: 'dispatch@ocalapremierseptic.com',
  streetAddress: '2410 SW 17th Road, Suite 104, Ocala, FL 34471',
  officeHours: 'Mon–Sat: 7:00 AM – 7:00 PM',
  emergencyHours: '24/7/365 Emergency Dispatch',
  timezone: 'America/New_York',

  // Fill ONLY with the prospect's real numbers.
  // Optional Metrics & Trust Details (leave empty to hide automatically)
  yearsInBusiness: '',
  foundedYear: '',
  googleRating: '',
  reviewCount: '',
  googleReviewsUrl: '',
  tanksPumped: '',
  crewCount: '',
  avgEmergencyEtaMinutes: undefined,
  licenseNumber: '',
  insuranceCoverage: '',
  founderName: '',
  complianceBadges: [],
  paymentMethods: [],
  // Confirm offered services with the prospect; remove any they do not provide.
  enabledServices: ['septic-pumping', 'emergency-backup', 'drain-field', 'real-estate-inspection', 'grease-trap', 'camera-inspection'],
  guarantees: [],
  serviceWarranties: {},
  maintenancePlan: undefined,
  faqs: [
    { question: 'How often should a septic tank be pumped?', answer: 'The right interval depends on tank size, household size and water use. A septic professional can assess your system and recommend a schedule.' },
    { question: 'What are signs of a septic problem?', answer: 'Slow drains, gurgling, sewage odors, backups or wet ground near the drain field can signal a problem. Stop using water if sewage is backing up and call for help.' },
    { question: 'What should I do during a sewage backup?', answer: 'Stop using water, do not flush, keep children and pets away from sewage, and call a septic professional. Avoid contact with contaminated water.' },
    { question: 'Can I flush wipes or grease?', answer: 'Avoid flushing wipes, even those labeled flushable, and keep grease out of drains. They can clog pipes and interfere with your system.' },
    { question: 'How can I protect my drain field?', answer: 'Keep vehicles and heavy equipment off the field, direct roof and surface water away, and avoid planting deep-rooted trees nearby.' },
    { question: 'Where is my septic tank?', answer: 'Property records or an existing site plan may help locate it. A septic professional can help find the tank if its location is unknown.' },
    { question: 'What happens during a septic inspection?', answer: 'An inspection can assess accessible system components and signs of problems. Ask the inspector what is included and whether any records or access are needed.' },
  ],
  socialLinks: {},
  stateNote: '',

  // Add only real reviews with permission.
  reviews: [],

  // Empty strings show a placeholder; replace demo images with the client's own photos.
  photos: {
    alt: { hero: 'Septic vacuum truck with tank', about: 'Technician standing in front of a vacuum truck', clean: 'Residential lawn with a flush septic riser', camera: 'Sewer inspection camera and monitor', pumpout: 'Technician pumping a septic tank', drainField: 'Drain field installation with excavator and technician' },
    hero: '/images/vacuum-truck.webp',
    about: '/images/technician.webp',
    clean: '/images/clean-yard.webp',
    camera: '/images/camera-inspection.webp',
    pumpout: '/images/pumpout.webp',
    drainField: '/images/drain-field.webp',
    gallery: [
      { src: '/images/vacuum-truck-gallery.webp', title: 'Septic vacuum truck', caption: 'A vacuum truck equipped with a septic tank.' },
      { src: '/images/pumpout.webp', title: 'Septic tank pump-out', caption: 'A technician pumps a residential septic tank.' },
      { src: '/images/drain-field.webp', title: 'Drain field installation', caption: 'Drain field lines being installed in a yard.' },
      { src: '/images/clean-yard-gallery.webp', title: 'Septic riser access', caption: 'A flush septic riser in a residential lawn.' },
      { src: '/images/camera-inspection.webp', title: 'Sewer camera inspection', caption: 'Camera inspection equipment and monitor.' },
      { src: '/images/technician.webp', title: 'Septic technician', caption: 'A technician standing in front of a vacuum truck.' },
    ],
  },
};

export default clientConfig;
