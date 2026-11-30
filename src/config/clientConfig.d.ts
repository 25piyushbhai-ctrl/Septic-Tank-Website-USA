export interface ClientConfig {
  companyName: string;
  city: string;
  state: string;
  county: string;
  serviceAreas: string[];
  phoneNumber: string;
  email: string;
  streetAddress: string;
  emergencyHours: string;
  officeHours: string;
  yearsInBusiness: string;
  foundedYear: string;
  googleRating: string;
  reviewCount: string;
  tanksPumped: string;
  avgEmergencyEtaMinutes: number;
  licenseNumber: string;
  insuranceCoverage: string;
  founderName: string;
}

export declare const clientConfig: ClientConfig;
export default clientConfig;
