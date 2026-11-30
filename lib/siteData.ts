import clientConfig from '@/src/config/clientConfig';
import type { ServiceId } from './septicLogic';

export interface ServiceDetail {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  startingPrice: string;
  typicalDuration: string;
  warranty: string;
  featured?: boolean;
  signsYouNeedIt: string[];
  whatsIncluded: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 'septic-pumping',
    number: '01',
    title: 'Septic Tank Pumping',
    shortTitle: 'Tank Pumping',
    tagline: 'Complete multi-compartment pump-out with complimentary baffle & effluent filter check.',
    description:
      'We pump both solids and liquid layers cleanly—never just "skimming the top." Every appointment includes inlet/outlet baffle verification, sludge depth measurement, and full sod restoration around the access lid.',
    startingPrice: '$325',
    typicalDuration: '45–60 min',
    warranty: 'Clean Yard Guarantee',
    featured: true,
    signsYouNeedIt: [
      'More than 3 years since your last documented pump-out',
      'Toilets flushing sluggishly or gurgling after laundry cycles',
      'Subtle sulfur or sewage odors near the tank lid after rain',
      'Expanding household occupancy or recent guest stays',
    ],
    whatsIncluded: [
      'Full vacuum evacuation of primary & secondary compartments',
      'Effluent filter cleaning and inlet/outlet tee baffle inspection',
      'Written tank health report & next recommended pump date',
      'Careful hand-excavation (if needed) with clean turf replacement',
    ],
  },
  {
    id: 'emergency-backup',
    number: '02',
    title: '24/7 Emergency Backup Repair',
    shortTitle: '24/7 Emergency',
    tagline: `Rapid ${clientConfig.avgEmergencyEtaMinutes}-minute average response across ${clientConfig.city} for active sewage backups.`,
    description:
      'When tubs back up or sewage surfaces in the yard, minutes matter. Our on-call trucks stay staged across the region with vacuum pumps, heavy-duty snakes, hydro-jetters, and replacement lift-station floats ready to resolve backups in a single visit.',
    startingPrice: '$275',
    typicalDuration: '60–90 min',
    warranty: '1-Year Repair Warranty',
    featured: true,
    signsYouNeedIt: [
      'Wastewater backing up into lowest-level showers or floor drains',
      'Septic lift-station high-water alarm sounding or flashing red',
      'Standing gray or dark water pooling near the tank or cleanout',
      'Multiple toilets and sinks draining simultaneously slow or stopped',
    ],
    whatsIncluded: [
      'Priority live dispatch with SMS technician ETA tracking',
      'Emergency pump-down, main line clearing, or pump float repair',
      'Root-cause diagnosis so the backup does not repeat next week',
      'Upfront flat-rate approval before any repair work begins',
    ],
  },
  {
    id: 'drain-field',
    number: '03',
    title: 'Drain Field Installation & Repair',
    shortTitle: 'Drain Field',
    tagline: 'Engineered leach field rejuvenation, distribution box replacement, and full Florida DOH-permitted installs.',
    description:
      'A failing drain field does not always require a full replacement. We perform honest percolation diagnostics first—handling distribution box leveling, hydro-jetting lateral lines, and complete permitted replacements built for local soil conditions.',
    startingPrice: '$1,850',
    typicalDuration: '1–2 days',
    warranty: '5-Year Workmanship Warranty',
    signsYouNeedIt: [
      'Spongy, saturated soil or standing water over the leach field',
      'Unusually bright green, fast-growing grass strips over drain lines',
      'Persistent outdoor sewage smell even right after pumping the tank',
      'System backing up again within weeks of a routine pump-out',
    ],
    whatsIncluded: [
      'Soil evaluation, hydraulic load test & County Health Dept. permitting',
      'Heavy-duty chamber or gravel-pipe leach field engineering',
      'Distribution box leveling and root-barrier protection',
      'Final grading and clean site restoration upon inspection sign-off',
    ],
  },
  {
    id: 'real-estate-inspection',
    number: '04',
    title: 'Real Estate Septic Inspections',
    shortTitle: 'Real Estate',
    tagline: 'Same-day digital inspection reports with HD photos for home buyers, sellers, and title agents.',
    description:
      'Protect your real estate closing from $12,000+ hidden surprises. Our licensed inspectors uncover tank structural integrity, drain field absorption capacity, and permit compliance—delivering a clear, lender-ready PDF report within 24 hours.',
    startingPrice: '$245',
    typicalDuration: '60–75 min',
    warranty: 'Lender & VA/FHA Compliant',
    signsYouNeedIt: [
      'Purchasing a home on private septic during your inspection period',
      'Listing a property and wanting clean pre-sale certification',
      'Refinancing with VA, FHA, or conventional lender septic requirements',
      'Unknown system age, missing county records, or unverified repairs',
    ],
    whatsIncluded: [
      'Full tank excavation, hydraulic flow test & drain field probing',
      'Structural check of concrete walls, lid, risers, and baffles',
      'Timestamped HD photo documentation & pass/repair breakdown',
      'Same-day PDF report emailed to buyer, agent, and closing coordinator',
    ],
  },
  {
    id: 'grease-trap',
    number: '05',
    title: 'Grease Trap Cleaning',
    shortTitle: 'Grease Traps',
    tagline: 'Scheduled commercial hydro-vacuum pumping with manifest documentation for local restaurants & facilities.',
    description:
      'Keep your kitchen open, odor-free, and 100% compliant with local wastewater ordinances. We service indoor under-sink interceptors and exterior 500–2,500 gallon commercial traps on quiet off-peak schedules.',
    startingPrice: '$295',
    typicalDuration: '45–90 min',
    warranty: 'Manifest Compliance Guaranteed',
    signsYouNeedIt: [
      'Slow commercial three-compartment sinks or floor drain backups',
      'FOG (fats, oils, grease) exceeding 25% of trap liquid depth',
      'Upcoming municipal health or pretreatment compliance inspection',
      'Lingering grease odors near kitchen drains or exterior lids',
    ],
    whatsIncluded: [
      'Complete pump-out, wall scraping, and inlet/outlet tee clearing',
      'Official FDEP-compliant disposal manifest for city inspectors',
      'Off-hours early-morning scheduling to avoid guest disruption',
      'Automated recurring 30-, 60-, or 90-day maintenance reminders',
    ],
  },
  {
    id: 'camera-inspection',
    number: '06',
    title: 'Sewer Line Camera Inspection',
    shortTitle: 'Camera Scope',
    tagline: 'HD self-leveling fiber-optic video scoping and electronic sonde locating—no blind digging.',
    description:
      'See the exact inside of your main sewer line in real time before paying for excavation. Our waterproof HD push-cameras pinpoint tree root intrusions, pipe bellies, offset joints, and exact underground tank locations to the inch.',
    startingPrice: '$195',
    typicalDuration: '30–45 min',
    warranty: 'HD Video Recording Included',
    signsYouNeedIt: [
      'Recurring main-line clogs that return after standard snaking',
      'Mature oak or palm trees growing between the home and septic tank',
      'Buying an older home built with cast-iron or clay sewer lines',
      'Unable to locate a buried septic tank lid or distribution box',
    ],
    whatsIncluded: [
      'Up to 200 ft of HD self-leveling color fiber-optic scoping',
      '512Hz electronic sonde surface marking of exact problem depth',
      'Downloadable video file and technician voice walkthrough',
      'Clear repair options—from targeted spot fix to hydro-jetting',
    ],
  },
];

export interface ComparisonRow {
  feature: string;
  us: string;
  typical: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Pricing Transparency',
    us: 'Upfront flat-rate written quote before any hose leaves the truck',
    typical: 'Vague phone quotes that double after they open the lid',
  },
  {
    feature: 'Digging & After-Hours Fees',
    us: 'Clear flat rates—no surprise shovel surcharges or weekend markups',
    typical: 'Hidden fees for digging, hose length, and evening calls',
  },
  {
    feature: 'Yard & Lawn Protection',
    us: 'Clean Yard Guarantee: protective turf mats & neat sod replacement',
    typical: 'Tire ruts across grass and piled dirt left around the lid',
  },
  {
    feature: 'Emergency Response Time',
    us: `24/7 live local dispatch (${clientConfig.avgEmergencyEtaMinutes}-min avg ETA in ${clientConfig.city})`,
    typical: 'Voicemail after 5 PM or 2–3 day waiting lists',
  },
  {
    feature: 'Licensing & Disposal',
    us: `${clientConfig.licenseNumber} & EPA/FDEP-certified disposal`,
    typical: 'Unlicensed operators cutting corners on permits & dumping',
  },
  {
    feature: 'Inspection Proof',
    us: 'Complimentary baffle check & digital health report with every pump',
    typical: 'Quick partial skim with zero documentation',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  service: string;
  date: string;
  rating: number;
  outcome: string;
  quote: string;
}

export function getLocalReviews(): ReviewItem[] {
  const areas = clientConfig.serviceAreas;
  const areaAt = (idx: number) => areas[idx % areas.length] ?? clientConfig.city;

  return [
    {
      id: 'rev-1',
      author: 'Patricia & Robert Halstead',
      neighborhood: areaAt(0),
      service: '24/7 Emergency Backup Repair',
      date: '2 weeks ago',
      rating: 5,
      outcome: 'On site in 38 minutes · $0 hidden fees',
      quote:
        'Our master bath backed up on a Sunday evening with family visiting. Their technician arrived in under 40 minutes, pumped the tank, replaced a failed lift-station float, and charged the exact flat rate quoted on the phone.',
    },
    {
      id: 'rev-2',
      author: 'David & Michelle Kowalski',
      neighborhood: areaAt(1),
      service: 'Septic Tank Pumping',
      date: '1 month ago',
      rating: 5,
      outcome: '1,200-gal full pump-out · Spotless lawn',
      quote:
        'I was worried a heavy pump truck would tear up our freshly laid St. Augustine sod. They laid down turf mats, located the lid electronically without random poking, and left our backyard looking untouched.',
    },
    {
      id: 'rev-3',
      author: 'Sandra Whitaker, Realtor',
      neighborhood: areaAt(2),
      service: 'Real Estate Septic Inspection',
      date: '1 month ago',
      rating: 5,
      outcome: 'Same-day PDF report · Saved $4,200 at closing',
      quote:
        'Their inspector caught a cracked outlet baffle and a tilted distribution box before closing. The photo-documented report arrived the same afternoon and gave my buyers everything needed for a seller credit.',
    },
    {
      id: 'rev-4',
      author: 'Thomas G. Reynolds',
      neighborhood: areaAt(3),
      service: 'Drain Field Repair',
      date: '2 months ago',
      rating: 5,
      outcome: 'Repaired D-box & jetted lines · Avoided full replacement',
      quote:
        'Another contractor quoted $14,500 for a brand-new drain field without even scoping the lines. This crew ran a camera, found a root blockage at the distribution box, fixed it in one day, and saved us over ten grand.',
    },
    {
      id: 'rev-5',
      author: 'Evelyn & Gary Lindholm',
      neighborhood: areaAt(4),
      service: 'Sewer Line Camera Inspection',
      date: '2 months ago',
      rating: 5,
      outcome: 'Pinpointed oak root intrusion to the inch',
      quote:
        'Seeing the live HD video of our sewer line on their monitor took all the guesswork out. Professional, polite, uniformed, and genuinely honest from the first call to the final invoice.',
    },
    {
      id: 'rev-6',
      author: 'Carlos Mendoza, Kitchen Manager',
      neighborhood: areaAt(0),
      service: 'Commercial Grease Trap Cleaning',
      date: '3 months ago',
      rating: 5,
      outcome: '6:00 AM off-hours pump · 100% city inspection pass',
      quote:
        'They pump our 1,500-gallon exterior grease interceptor every 60 days before our prep cooks arrive. Manifest paperwork is always emailed immediately and our health inspections pass without a single note.',
    },
  ];
}

export interface AreaCoverageInfo {
  name: string;
  etaMinutes: number;
  zipCodes: string;
  station: string;
  localInsight: string;
  mapX: number;
  mapY: number;
}

const DEFAULT_AREA_PROFILES: Omit<AreaCoverageInfo, 'name'>[] = [
  {
    etaMinutes: 35,
    zipCodes: '34470, 34471, 34474, 34476, 34480',
    station: 'Central Dispatch HQ · SW 17th Rd',
    localInsight:
      'Full coverage for historic oak-canopy lots, equestrian acreage, and modern residential subdivisions.',
    mapX: 52,
    mapY: 44,
  },
  {
    etaMinutes: 40,
    zipCodes: '34420, 34421',
    station: 'South Corridor Unit · US-441',
    localInsight:
      'Specialized in sandy-ridge drain field maintenance and high-efficiency aerobic septic risers.',
    mapX: 58,
    mapY: 66,
  },
  {
    etaMinutes: 42,
    zipCodes: '34488, 34489',
    station: 'East Basin Unit · SR-40',
    localInsight:
      'Spring-basin environmental compliance and nitrogen-reducing septic maintenance specialists.',
    mapX: 74,
    mapY: 36,
  },
  {
    etaMinutes: 48,
    zipCodes: '34431, 34432, 34433',
    station: 'West Marion Unit · SR-40 West',
    localInsight:
      'High-water-table lift stations, river-corridor inspections, and long-hose rural driveway access.',
    mapX: 23,
    mapY: 56,
  },
  {
    etaMinutes: 45,
    zipCodes: '32159, 32162, 32163',
    station: 'South Basin Crew · US-301',
    localInsight:
      'Rapid real estate closing inspections, preventive maintenance plans, and HOA-friendly clean-yard service.',
    mapX: 66,
    mapY: 82,
  },
];

export function getAreaCoverageList(): AreaCoverageInfo[] {
  return clientConfig.serviceAreas.map((name, idx) => {
    const profile = DEFAULT_AREA_PROFILES[idx % DEFAULT_AREA_PROFILES.length];
    return {
      name,
      ...profile,
    };
  });
}
