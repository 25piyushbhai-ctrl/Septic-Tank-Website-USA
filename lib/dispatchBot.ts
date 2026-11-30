import type { ClientConfig } from '../src/config/clientConfig';
import {
  calculateEstimateRange,
  generateDispatchTicket,
  validatePhone,
  type ServiceId,
  type UrgencyOption,
} from './septicLogic';

export type BotStep = 'topic' | 'urgency' | 'location' | 'phone' | 'confirmed';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  meta?: {
    ticketId?: string;
    isDemo?: boolean;
    estimateLabel?: string;
    serviceTitle?: string;
    location?: string;
    phone?: string;
  };
}

export interface DispatchBotState {
  step: BotStep;
  selectedTopic: string | null;
  serviceId: ServiceId;
  urgency: UrgencyOption;
  urgencyLabel: string | null;
  location: string | null;
  phone: string | null;
  ticketId: string | null;
  messages: ChatMessage[];
}

export interface QuickReplyOption {
  id: string;
  label: string;
  value: string;
  serviceId?: ServiceId;
  urgency?: UrgencyOption;
}

export const DEMO_DISPATCH_NOTICE =
  'Demo mode: this request is not sent. After launch it goes straight to dispatch.';

export const TOPIC_QUICK_REPLIES: QuickReplyOption[] = [
  {
    id: 'emergency',
    label: 'Emergency Backup',
    value: 'Emergency Backup',
    serviceId: 'emergency-backup',
  },
  {
    id: 'pumping',
    label: 'Schedule Tank Pumping',
    value: 'Schedule Tank Pumping',
    serviceId: 'septic-pumping',
  },
  {
    id: 'price',
    label: 'Get Ballpark Price',
    value: 'Get Ballpark Price',
    serviceId: 'septic-pumping',
  },
  {
    id: 'inspection',
    label: 'Real Estate Inspection',
    value: 'Real Estate Inspection',
    serviceId: 'real-estate-inspection',
  },
];

export const URGENCY_QUICK_REPLIES: QuickReplyOption[] = [
  {
    id: 'active-emergency',
    label: 'Active Backup / Right Now',
    value: 'Active Backup / Right Now',
    urgency: 'emergency-now',
  },
  {
    id: 'soon',
    label: 'Slow Drains / Within 24 Hours',
    value: 'Slow Drains / Within 24 Hours',
    urgency: 'within-24h',
  },
  {
    id: 'routine',
    label: 'Routine / This Week',
    value: 'Routine / This Week',
    urgency: 'routine-schedule',
  },
];

function formatTime(): string {
  return 'Just now';
}

export function createInitialBotState(config: ClientConfig): DispatchBotState {
  return {
    step: 'topic',
    selectedTopic: null,
    serviceId: 'septic-pumping',
    urgency: 'within-24h',
    urgencyLabel: null,
    location: null,
    phone: null,
    ticketId: null,
    messages: [
      {
        id: 'welcome-1',
        sender: 'bot',
        text: `Hi! Need emergency septic service or a quick pumping quote in ${config.city}? I can help right now.`,
        timestamp: formatTime(),
      },
    ],
  };
}

function inferServiceFromText(input: string): {
  serviceId: ServiceId;
  topicLabel: string;
} {
  const lower = input.toLowerCase();
  if (
    lower.includes('backup') ||
    lower.includes('emergency') ||
    lower.includes('overflow') ||
    lower.includes('flood') ||
    lower.includes('smell')
  ) {
    return { serviceId: 'emergency-backup', topicLabel: 'Emergency Backup' };
  }
  if (
    lower.includes('real estate') ||
    lower.includes('inspect') ||
    lower.includes('buying') ||
    lower.includes('selling')
  ) {
    return {
      serviceId: 'real-estate-inspection',
      topicLabel: 'Real Estate Inspection',
    };
  }
  if (
    lower.includes('drain field') ||
    lower.includes('leach') ||
    lower.includes('soggy')
  ) {
    return { serviceId: 'drain-field', topicLabel: 'Drain Field Repair' };
  }
  if (lower.includes('grease')) {
    return { serviceId: 'grease-trap', topicLabel: 'Grease Trap Cleaning' };
  }
  if (lower.includes('camera') || lower.includes('scope')) {
    return {
      serviceId: 'camera-inspection',
      topicLabel: 'Sewer Line Camera Inspection',
    };
  }
  if (
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('quote') ||
    lower.includes('ballpark')
  ) {
    return { serviceId: 'septic-pumping', topicLabel: 'Get Ballpark Price' };
  }
  return { serviceId: 'septic-pumping', topicLabel: 'Schedule Tank Pumping' };
}

function inferUrgencyFromText(input: string): UrgencyOption {
  const lower = input.toLowerCase();
  if (
    lower.includes('now') ||
    lower.includes('emerg') ||
    lower.includes('backup') ||
    lower.includes('today') ||
    lower.includes('asap') ||
    lower.includes('urgent')
  ) {
    return 'emergency-now';
  }
  if (
    lower.includes('24') ||
    lower.includes('slow') ||
    lower.includes('tomorrow') ||
    lower.includes('odor')
  ) {
    return 'within-24h';
  }
  return 'routine-schedule';
}

export function getQuickRepliesForStep(
  state: DispatchBotState,
  config: ClientConfig
): QuickReplyOption[] {
  if (state.step === 'topic') {
    return TOPIC_QUICK_REPLIES;
  }
  if (state.step === 'urgency') {
    return URGENCY_QUICK_REPLIES;
  }
  if (state.step === 'location') {
    return config.serviceAreas.map((area) => ({
      id: `area-${area.name.toLowerCase().replace(/\s+/g, '-')}`,
      label: area.name,
      value: area.name,
    }));
  }
  return [];
}

export function processBotInput(
  state: DispatchBotState,
  rawInput: string,
  config: ClientConfig,
  options?: {
    serviceId?: ServiceId;
    urgency?: UrgencyOption;
    ticketSeed?: number;
  }
): DispatchBotState {
  const trimmed = rawInput.trim();
  if (!trimmed) return state;

  const userMsg: ChatMessage = {
    id: `u-${state.messages.length + 1}`,
    sender: 'user',
    text: trimmed,
    timestamp: formatTime(),
  };

  if (state.step === 'topic') {
    const inferred = inferServiceFromText(trimmed);
    const serviceId = options?.serviceId ?? inferred.serviceId;
    const topicLabel = options?.serviceId ? trimmed : inferred.topicLabel;
    const estimate = calculateEstimateRange({
      serviceId,
      urgency: 'within-24h',
    });

    const priceLead =
      topicLabel === 'Get Ballpark Price'
        ? `Typical residential pumping in ${config.city} runs ${estimate.label} flat-rate with zero hidden fees. `
        : '';

    const botMsg: ChatMessage = {
      id: `b-${state.messages.length + 2}`,
      sender: 'bot',
      text: `${priceLead}Step 1 of 3: How urgent is your situation right now?`,
      timestamp: formatTime(),
    };

    return {
      ...state,
      step: 'urgency',
      selectedTopic: topicLabel,
      serviceId,
      messages: [...state.messages, userMsg, botMsg],
    };
  }

  if (state.step === 'urgency') {
    const urgency = options?.urgency ?? inferUrgencyFromText(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${state.messages.length + 2}`,
      sender: 'bot',
      text: `Understood. Step 2 of 3: Which neighborhood or address around ${config.city} is the property located in?`,
      timestamp: formatTime(),
    };

    return {
      ...state,
      step: 'location',
      urgency,
      urgencyLabel: trimmed,
      messages: [...state.messages, userMsg, botMsg],
    };
  }

  if (state.step === 'location') {
    const botMsg: ChatMessage = {
      id: `b-${state.messages.length + 2}`,
      sender: 'bot',
      text: `Great — we serve ${trimmed}. Step 3 of 3: What is the best phone number for our team to text or call with your flat-rate quote?`,
      timestamp: formatTime(),
    };

    return {
      ...state,
      step: 'phone',
      location: trimmed,
      messages: [...state.messages, userMsg, botMsg],
    };
  }

  if (state.step === 'phone') {
    const phoneCheck = validatePhone(trimmed);
    if (!phoneCheck.valid) {
      const botMsg: ChatMessage = {
        id: `b-${state.messages.length + 2}`,
        sender: 'bot',
        text: `Please enter a valid 10-digit phone number (for example, ${config.phoneNumber}) so our dispatch team can reach you.`,
        timestamp: formatTime(),
      };
      return {
        ...state,
        messages: [...state.messages, userMsg, botMsg],
      };
    }

    const estimate = calculateEstimateRange({
      serviceId: state.serviceId,
      urgency: state.urgency,
    });
    const ticketId = config.demoMode
      ? null
      : generateDispatchTicket(config.city, options?.ticketSeed);

    const confirmationText = config.demoMode
      ? `Thanks! Here is a preview of the dispatch request for ${state.location ?? config.city}. ${DEMO_DISPATCH_NOTICE}`
      : `Got it! Our on-call technician in ${config.city} has received your priority dispatch alert and will text or call you shortly.`;

    const botMsg: ChatMessage = {
      id: `b-${state.messages.length + 2}`,
      sender: 'bot',
      text: confirmationText,
      timestamp: formatTime(),
      meta: {
        ticketId: ticketId ?? undefined,
        isDemo: config.demoMode,
        estimateLabel: estimate.label,
        serviceTitle: state.selectedTopic ?? 'Septic Service',
        location: state.location ?? config.city,
        phone: phoneCheck.formatted,
      },
    };

    return {
      ...state,
      step: 'confirmed',
      phone: phoneCheck.formatted,
      ticketId,
      messages: [...state.messages, userMsg, botMsg],
    };
  }

  const followUpText = config.demoMode
    ? `${DEMO_DISPATCH_NOTICE} You can call ${config.phoneNumber} or restart the preview below.`
    : `Your request${state.ticketId ? ` (#${state.ticketId})` : ''} is with our ${config.city} dispatch desk. For immediate voice support, call ${config.phoneNumber} or start a new request below.`;

  const botMsg: ChatMessage = {
    id: `b-${state.messages.length + 2}`,
    sender: 'bot',
    text: followUpText,
    timestamp: formatTime(),
  };

  return {
    ...state,
    messages: [...state.messages, userMsg, botMsg],
  };
}
