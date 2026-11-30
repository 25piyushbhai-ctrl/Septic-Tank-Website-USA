export type ServiceId =
  | 'septic-pumping'
  | 'emergency-backup'
  | 'drain-field'
  | 'real-estate-inspection'
  | 'grease-trap'
  | 'camera-inspection';

export type TankSizeOption =
  | '750-gal'
  | '1000-gal'
  | '1250-gal'
  | '1500-plus'
  | 'unknown';

export type UrgencyOption =
  | 'emergency-now'
  | 'within-24h'
  | 'routine-schedule';

export interface EstimateFormState {
  serviceId: ServiceId;
  urgency: UrgencyOption;
  tankSize: TankSizeOption;
  serviceArea: string;
  address: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

export interface EstimateRangeResult {
  min: number;
  max: number;
  label: string;
  emergencyNote: string;
}

export function formatTelHref(phoneNumber: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.length === 10) {
    return `tel:+1${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('1')) {
    return `tel:+${digits}`;
  }
  return `tel:${digits}`;
}

export function validatePhone(raw: string): {
  valid: boolean;
  formatted: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      formatted: '',
      error: 'Please enter a callback phone number.',
    };
  }
  const digits = trimmed.replace(/\D/g, '');
  const normalized =
    digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;

  if (normalized.length !== 10) {
    return {
      valid: false,
      formatted: trimmed,
      error: 'Enter a valid 10-digit US phone number (e.g., (555) 234-5678).',
    };
  }

  const formatted = `(${normalized.slice(0, 3)}) ${normalized.slice(3, 6)}-${normalized.slice(6)}`;
  return { valid: true, formatted };
}

export function validateEmail(
  raw: string,
  required = false
): {
  valid: boolean;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    if (required) {
      return { valid: false, error: 'Please enter your email address.' };
    }
    return { valid: true };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

const BASE_SERVICE_PRICES: Record<ServiceId, { min: number; max: number }> = {
  'septic-pumping': { min: 325, max: 465 },
  'emergency-backup': { min: 275, max: 540 },
  'drain-field': { min: 1850, max: 4900 },
  'real-estate-inspection': { min: 245, max: 375 },
  'grease-trap': { min: 295, max: 525 },
  'camera-inspection': { min: 195, max: 325 },
};

const TANK_SIZE_DELTAS: Record<TankSizeOption, number> = {
  '750-gal': -30,
  '1000-gal': 0,
  '1250-gal': 55,
  '1500-plus': 115,
  unknown: 0,
};

export function calculateEstimateRange(params: {
  serviceId: ServiceId;
  tankSize?: TankSizeOption;
  urgency?: UrgencyOption;
}): EstimateRangeResult {
  const base =
    BASE_SERVICE_PRICES[params.serviceId] ??
    BASE_SERVICE_PRICES['septic-pumping'];
  const tankDelta =
    params.serviceId === 'septic-pumping' ||
    params.serviceId === 'emergency-backup'
      ? TANK_SIZE_DELTAS[params.tankSize ?? 'unknown']
      : 0;

  const urgencyDelta = params.urgency === 'emergency-now' ? 75 : 0;

  const min = Math.max(175, base.min + tankDelta + urgencyDelta);
  const max = Math.max(min + 90, base.max + tankDelta + urgencyDelta);

  const emergencyNote =
    params.urgency === 'emergency-now'
      ? 'Includes priority urgent dispatch. Exact flat-rate quote confirmed on site before any work starts.'
      : 'Upfront flat-rate pricing confirmed on site before any work begins. Zero hidden fees.';

  return {
    min,
    max,
    label: `$${min.toLocaleString('en-US')} – $${max.toLocaleString('en-US')}`,
    emergencyNote,
  };
}

export function validateEstimateStep(
  step: 1 | 2 | 3,
  form: EstimateFormState
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (step === 1) {
    if (!form.serviceId) {
      errors.serviceId = 'Please select the service you need.';
    }
    if (!form.urgency) {
      errors.urgency = 'Please select how urgently you need service.';
    }
  }

  if (step === 2) {
    if (!form.serviceArea.trim()) {
      errors.serviceArea = 'Please select your service area.';
    }
    if (form.address.trim().length < 5) {
      errors.address = 'Please enter your street address for accurate routing.';
    }
  }

  if (step === 3) {
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const phoneCheck = validatePhone(form.phone);
    if (!phoneCheck.valid && phoneCheck.error) {
      errors.phone = phoneCheck.error;
    }
    const emailCheck = validateEmail(form.email, false);
    if (!emailCheck.valid && emailCheck.error) {
      errors.email = emailCheck.error;
    }
  }

  return errors;
}

export function generateDispatchTicket(
  city: string,
  seedNumber?: number
): string {
  const prefix =
    city
      .replace(/[^A-Za-z]/g, '')
      .slice(0, 3)
      .toUpperCase() || 'DSP';
  const code = seedNumber ?? Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${code}`;
}

export function parseLeadingMetric(value?: string): {
  numeric: number;
  suffix: string;
} | null {
  if (!value) return null;
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d[\d,]*)(.*)$/);
  if (!match) return null;
  const numeric = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return { numeric, suffix: match[2] ?? '' };
}

export function getTankSizingRecommendation(
  bedrooms: number,
  householdSize: number,
  stateNote?: string
): {
  recommendedGallons: string;
  pumpIntervalYears: string;
  note: string;
} {
  const clampedBeds = Math.max(1, Math.min(6, Math.round(bedrooms)));
  const clampedPeople = Math.max(1, Math.min(10, Math.round(householdSize)));

  let gallons = 1000;
  if (clampedBeds <= 2) gallons = 900;
  else if (clampedBeds === 3) gallons = 1000;
  else if (clampedBeds === 4) gallons = 1250;
  else gallons = 1500;

  let interval = 'Every 3–4 years';
  if (clampedPeople >= 5 || (clampedPeople >= 4 && gallons <= 1000)) {
    interval = 'Every 2–3 years';
  } else if (clampedPeople <= 2 && gallons >= 1000) {
    interval = 'Every 4–5 years';
  }

  const defaultNote =
    clampedPeople >= 5
      ? 'High-occupancy homes benefit from annual effluent filter checks between full pump-outs.'
      : 'Regular scheduled pumping helps prevent solids from reaching and clogging your residential drain field.';

  return {
    recommendedGallons: `${gallons.toLocaleString('en-US')} gal`,
    pumpIntervalYears: interval,
    note: stateNote && clampedPeople < 5 ? stateNote : defaultNote,
  };
}
