import clientConfig, {
  type ClientConfig,
  type ServiceAreaConfig,
} from '@/src/config/clientConfig';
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

export function getServices(config: ClientConfig = clientConfig): ServiceDetail[] {
  const emergencyTagline = config.avgEmergencyEtaMinutes
    ? `Rapid ${config.avgEmergencyEtaMinutes}-minute average response across ${config.city} for active sewage backups.`
    : `Rapid 24/7 response across ${config.city} for active sewage backups and lift-station alarms.`;

  return [
    {
      id: 'septic-pumping',
      number: '01',
      title: 'Septic Tank Pumping',
      shortTitle: 'Tank Pumping',
      tagline:
        'Complete multi-compartment pump-out with complimentary baffle & effluent filter check.',
      description:
        'We pump both solids and liquid layers thoroughly—never just "skimming the top." Every appointment includes inlet/outlet baffle verification, sludge depth measurement, and clean turf restoration around the access lid.',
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
      tagline: emergencyTagline,
      description:
        'When tubs back up or sewage surfaces in the yard, minutes matter. Our on-call trucks stay stocked with vacuum pumps, heavy-duty snakes, hydro-jetters, and replacement lift-station floats ready to resolve backups fast.',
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
        'Priority live dispatch with SMS technician arrival updates',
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
      tagline:
        'Engineered leach field rejuvenation, distribution box replacement, and code-compliant installations.',
      description:
        'A struggling drain field does not always require a full replacement. We perform honest diagnostics first—handling distribution box leveling, lateral line clearing, and complete permitted replacements tailored to local soil conditions.',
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
        'Site evaluation, hydraulic flow check & required local permitting',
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
      tagline:
        'Same-day digital inspection reports with HD photos for home buyers, sellers, and title agents.',
      description:
        'Protect your real estate closing from costly hidden surprises. Our experienced inspectors evaluate tank structural integrity, drain field absorption capacity, and baffle condition—delivering a clear PDF report within 24 hours.',
      startingPrice: '$245',
      typicalDuration: '60–75 min',
      warranty: 'Detailed Digital Report',
      signsYouNeedIt: [
        'Purchasing a home on private septic during your inspection period',
        'Listing a property and wanting clean pre-sale documentation',
        'Refinancing with VA, FHA, or conventional lender septic requirements',
        'Unknown system age, missing local records, or unverified repairs',
      ],
      whatsIncluded: [
        'Full tank access, hydraulic flow test & drain field probing',
        'Structural check of tank walls, lid, risers, and baffles',
        'Timestamped photo documentation & clear repair recommendations',
        'Same-day PDF report emailed to buyer, agent, and closing coordinator',
      ],
    },
    {
      id: 'grease-trap',
      number: '05',
      title: 'Grease Trap Cleaning',
      shortTitle: 'Grease Traps',
      tagline:
        'Scheduled commercial hydro-vacuum pumping with disposal manifests for local restaurants & facilities.',
      description:
        'Keep your kitchen open, odor-free, and compliant with local wastewater ordinances. We service indoor under-sink interceptors and exterior 500–2,500 gallon commercial traps on quiet off-peak schedules.',
      startingPrice: '$295',
      typicalDuration: '45–90 min',
      warranty: 'Manifest Documentation Included',
      signsYouNeedIt: [
        'Slow commercial three-compartment sinks or floor drain backups',
        'FOG (fats, oils, grease) exceeding 25% of trap liquid depth',
        'Upcoming municipal health or pretreatment compliance inspection',
        'Lingering grease odors near kitchen drains or exterior lids',
      ],
      whatsIncluded: [
        'Complete pump-out, wall scraping, and inlet/outlet tee clearing',
        'Official disposal manifest provided for municipal records',
        'Off-hours early-morning scheduling to avoid guest disruption',
        'Automated recurring 30-, 60-, or 90-day maintenance reminders',
      ],
    },
    {
      id: 'camera-inspection',
      number: '06',
      title: 'Sewer Line Camera Inspection',
      shortTitle: 'Camera Scope',
      tagline:
        'HD self-leveling fiber-optic video scoping and electronic sonde locating—no blind digging.',
      description:
        'See the exact inside of your main sewer line in real time before paying for excavation. Our waterproof HD push-cameras pinpoint tree root intrusions, pipe bellies, offset joints, and exact underground tank locations to the inch.',
      startingPrice: '$195',
      typicalDuration: '30–45 min',
      warranty: 'HD Video Recording Included',
      signsYouNeedIt: [
        'Recurring main-line clogs that return after standard snaking',
        'Mature trees growing between the home and the septic tank',
        'Buying an older home built with cast-iron or clay sewer lines',
        'Unable to locate a buried septic tank lid or distribution box',
      ],
      whatsIncluded: [
        'Up to 200 ft of HD self-leveling color fiber-optic scoping',
        '512Hz electronic sonde surface marking of exact problem depth',
        'Downloadable video file and technician walkthrough',
        'Clear repair options—from targeted spot fix to hydro-jetting',
      ],
    },
  ];
}

export const SERVICES: ServiceDetail[] = getServices(clientConfig);

export interface ComparisonRow {
  feature: string;
  us: string;
  typical: string;
}

export function getComparisonRows(
  config: ClientConfig = clientConfig
): ComparisonRow[] {
  const etaNote = config.avgEmergencyEtaMinutes
    ? ` (${config.avgEmergencyEtaMinutes}-min avg ETA in ${config.city})`
    : ` across ${config.city}`;

  const licenseNote = config.licenseNumber
    ? `Licensed & insured in ${config.state} (${config.licenseNumber}) with responsible disposal`
    : `Licensed & insured in ${config.state} with proper municipal facility disposal`;

  return [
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
      us: `24/7 live local dispatch${etaNote}`,
      typical: 'Voicemail after 5 PM or 2–3 day waiting lists',
    },
    {
      feature: 'Licensing & Disposal',
      us: licenseNote,
      typical: 'Unverified operators cutting corners on permits & disposal',
    },
    {
      feature: 'Inspection Proof',
      us: 'Complimentary baffle check & written health summary with every pump',
      typical: 'Quick partial skim with zero documentation',
    },
  ];
}

export const COMPARISON_ROWS: ComparisonRow[] = getComparisonRows(clientConfig);

export function getAreaCoverageList(
  config: ClientConfig = clientConfig
): ServiceAreaConfig[] {
  return config.serviceAreas;
}
