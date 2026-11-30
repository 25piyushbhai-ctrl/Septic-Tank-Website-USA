export interface ServiceAreaConfig {
  name: string;
  zipCodes: string;
  etaMinutes: number;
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
      etaMinutes: 35,
      station: 'Central Dispatch Yard',
      insight:
        'Full residential and commercial septic service across central neighborhoods, equestrian estates, and newer subdivisions.',
      mapX: 50,
      mapY: 42,
    },
    {
      name: 'Belleview',
      zipCodes: '34420, 34421',
      etaMinutes: 40,
      station: 'South Corridor Unit',
      insight:
        'Routine tank pumping, riser installations, and drain field troubleshooting for residential lots along the US-441 corridor.',
      mapX: 56,
      mapY: 60,
    },
    {
      name: 'Silver Springs',
      zipCodes: '34488, 34489',
      etaMinutes: 42,
      station: 'East Corridor Unit',
      insight:
        'Preventive septic maintenance, camera scoping, and inspection reports for properties along SR-40 and surrounding neighborhoods.',
      mapX: 74,
      mapY: 36,
    },
    {
      name: 'Dunnellon',
      zipCodes: '34431, 34432, 34433',
      etaMinutes: 48,
      station: 'West County Unit',
      insight:
        'Extended-reach vacuum pumping, lift-station service, and real estate septic inspections for rural and river-corridor properties.',
      mapX: 22,
      mapY: 54,
    },
    {
      name: 'Summerfield',
      // TODO: Verify Summerfield Marion County ZIP codes (34491, 34492) with client before launch
      zipCodes: '34491, 34492',
      etaMinutes: 44,
      station: 'South Basin Crew',
      insight:
        'Same-day residential pumping, baffle inspections, and drain field diagnostics throughout southern Marion County communities.',
      mapX: 52,
      mapY: 76,
    },
    {
      name: 'The Villages',
      zipCodes: '32159, 32162, 32163',
      etaMinutes: 45,
      station: 'South Basin Crew',
      insight:
        'Clean-yard septic service, camera inspections, and prompt real estate inspection reporting for surrounding properties.',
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

  // Optional Metrics & Trust Details (leave empty to hide automatically)
  yearsInBusiness: '18+',
  foundedYear: '',
  googleRating: '4.9',
  reviewCount: '140+',
  googleReviewsUrl: '',
  tanksPumped: '2,500+',
  crewCount: '2 Vacuum Crews',
  avgEmergencyEtaMinutes: 45,
  licenseNumber: '',
  insuranceCoverage: '',
  founderName: '',
  complianceBadges: [],
  socialLinks: {},
  stateNote:
    'Routine pumping protects local drain fields from premature clogging and helps safeguard regional groundwater.',

  // Sample Reviews (replace with client's real Google reviews before launch)
  reviews: [
    {
      author: 'Patricia & Robert H.',
      area: 'Ocala',
      service: '24/7 Emergency Backup Repair',
      rating: 5,
      quote:
        'Our master bath backed up on a Sunday evening. Their technician arrived quickly, pumped the tank, replaced a failed lift-station float, and charged the exact flat rate quoted upfront.',
    },
    {
      author: 'David & Michelle K.',
      area: 'Belleview',
      service: 'Septic Tank Pumping',
      rating: 5,
      quote:
        'We were worried a heavy pump truck would tear up our lawn. The crew used protective mats, located the access lid cleanly, and left our backyard looking neat and untouched.',
    },
    {
      author: 'Sandra W.',
      area: 'Silver Springs',
      service: 'Real Estate Septic Inspection',
      rating: 5,
      quote:
        'Clear, thorough inspection with photos and an easy-to-read summary delivered the same day. Made our closing process smooth with zero last-minute surprises.',
    },
    {
      author: 'Thomas R.',
      area: 'Dunnellon',
      service: 'Drain Field Repair',
      rating: 5,
      quote:
        'Instead of pushing a full replacement right away, they ran a camera first, found a root blockage at the distribution box, and repaired it cleanly in a single day.',
    },
    {
      author: 'Evelyn & Gary L.',
      area: 'Summerfield',
      service: 'Sewer Line Camera Inspection',
      rating: 5,
      quote:
        'Seeing the live video of our sewer line took all the guesswork out of the repair. Polite, uniformed technicians and honest communication from the first phone call.',
    },
    {
      author: 'Carlos M.',
      area: 'The Villages',
      service: 'Commercial Grease Trap Cleaning',
      rating: 5,
      quote:
        'They service our exterior grease trap early before opening hours and send clean service documentation right away. Reliable, punctual, and easy to work with.',
    },
  ],

  // Local Photo Slots (empty string = clean neutral SVG placeholder)
  photos: {
    hero: '/images/hero-fleet.webp',
    about: '',
    clean: '/images/clean-yard.webp',
    camera: '/images/camera-inspection.webp',
    gallery: [
      {
        src: '/images/hero-fleet.webp',
        title: 'Commercial Vacuum Fleet',
        caption: 'Clean, modern vacuum service trucks maintained for residential driveways.',
      },
      {
        src: '/images/clean-yard.webp',
        title: 'Clean-Yard Riser Access',
        caption: 'Careful turf protection and flush riser installations that keep lawns tidy.',
      },
      {
        src: '/images/camera-inspection.webp',
        title: 'HD Fiber-Optic Diagnostics',
        caption: 'Precision video scoping and electronic locating without unnecessary digging.',
      },
      {
        src: '',
        title: 'On-Site Crew Team',
        caption: 'Replace this slot with a real photo of your local crew and lead technicians.',
      },
      {
        src: '',
        title: 'Drain Field Installation',
        caption: 'Replace this slot with a recent drain field or distribution box project.',
      },
      {
        src: '',
        title: 'Commercial Grease Service',
        caption: 'Replace this slot with commercial interceptor or pump-truck equipment.',
      },
    ],
  },
};

export default clientConfig;
