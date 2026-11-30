import clientConfig, { type ClientConfig, type ServiceAreaConfig } from '@/src/config/clientConfig';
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
  const services: Omit<ServiceDetail, 'warranty' | 'startingPrice' | 'typicalDuration' | 'whatsIncluded'>[] = [
    { id: 'septic-pumping', number: '01', title: 'Septic Tank Pumping', shortTitle: 'Tank Pumping', tagline: 'Routine pumping and septic tank care.', description: 'Regular tank maintenance helps manage solids and protect your septic system. The right schedule depends on your household and system.', signsYouNeedIt: ['It has been several years since the last pumping', 'Slow drains or gurgling plumbing', 'Unusual odors near the tank'], featured: true },
    { id: 'emergency-backup', number: '02', title: 'Emergency Backup Repair', shortTitle: 'Emergency Backup', tagline: 'Help for sewage backups and septic problems.', description: 'A backup needs prompt attention. Stop using water, avoid contact with sewage, and call for help.', signsYouNeedIt: ['Wastewater backing up into drains', 'Standing water near the tank', 'Multiple fixtures draining slowly'], featured: true },
    { id: 'drain-field', number: '03', title: 'Drain Field Installation & Repair', shortTitle: 'Drain Field', tagline: 'Evaluation and repair for drain field concerns.', description: 'Drain fields disperse treated wastewater into the soil. A professional assessment can help identify potential problems and appropriate next steps.', signsYouNeedIt: ['Wet ground or standing water over the field', 'Persistent sewage odors', 'Recurring backups'] },
    { id: 'real-estate-inspection', number: '04', title: 'Real Estate Septic Inspections', shortTitle: 'Real Estate', tagline: 'Understand the system before a property transaction.', description: 'A septic inspection can help buyers and sellers understand the condition of accessible system components.', signsYouNeedIt: ['Buying or selling a property with a septic system', 'Unknown system history', 'Questions about the system’s condition'] },
    { id: 'grease-trap', number: '05', title: 'Grease Trap Cleaning', shortTitle: 'Grease Traps', tagline: 'Maintenance for commercial grease interceptors.', description: 'Grease trap maintenance helps keep fats, oils and grease out of wastewater systems.', signsYouNeedIt: ['Slow commercial drains', 'Grease odors near drains', 'A grease interceptor due for maintenance'] },
    { id: 'camera-inspection', number: '06', title: 'Sewer Line Camera Inspection', shortTitle: 'Camera Scope', tagline: 'A closer look inside sewer lines.', description: 'A camera inspection can help identify visible obstructions or damage inside accessible sewer lines.', signsYouNeedIt: ['Recurring drain clogs', 'Concerns about roots or damaged pipes', 'An unexplained sewer line problem'] },
  ];
  return services.filter(service => !config.enabledServices || config.enabledServices.includes(service.id)).map(service => ({ ...service, startingPrice: '', typicalDuration: '', whatsIncluded: [], warranty: config.serviceWarranties?.[service.id]?.trim() ?? '' }));
}
export const SERVICES = getServices(clientConfig);
export interface ComparisonRow { feature: string; us: string; typical: string }
export function getComparisonRows(config: ClientConfig = clientConfig): ComparisonRow[] {
  return (config.guarantees ?? []).filter(item => item.trim()).map((item, index) => ({ feature: `Our commitment ${index + 1}`, us: item, typical: '' }));
}
export const COMPARISON_ROWS = getComparisonRows(clientConfig);
export function getAreaCoverageList(config: ClientConfig = clientConfig): ServiceAreaConfig[] { return config.serviceAreas; }
