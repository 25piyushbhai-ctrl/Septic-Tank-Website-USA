import test from 'node:test';
import assert from 'node:assert/strict';
import clientConfig, { type ClientConfig } from '../src/config/clientConfig';
import {
  calculateEstimateRange,
  formatTelHref,
  generateDispatchTicket,
  getTankSizingRecommendation,
  parseLeadingMetric,
  validateEmail,
  validateEstimateStep,
  validatePhone,
  type EstimateFormState,
} from './septicLogic';
import {
  createInitialBotState,
  DEMO_DISPATCH_NOTICE,
  getQuickRepliesForStep,
  processBotInput,
} from './dispatchBot';

const TEST_CONFIG: ClientConfig = {
  demoMode: false,
  companyName: 'Piney Woods Septic Co.',
  city: 'Tyler, TX',
  state: 'Texas',
  county: 'Smith County',
  serviceAreas: [
    {
      name: 'Tyler',
      zipCodes: '75701, 75703',
      etaMinutes: 35,
      insight: 'Central urban and suburban residential service.',
      mapX: 50,
      mapY: 50,
      station: 'Main Yard',
    },
    {
      name: 'Lindale',
      zipCodes: '75771',
      etaMinutes: 42,
      insight: 'Northern corridor pumping and repair.',
      mapX: 42,
      mapY: 28,
    },
  ],
  phoneNumber: '(903) 555-0142',
  email: 'dispatch@pineywoods.example',
  streetAddress: '100 Main St, Tyler, TX 75701',
  officeHours: 'Mon–Fri: 8:00 AM – 6:00 PM',
  emergencyHours: '24/7 Emergency Dispatch',
  timezone: 'America/Chicago',
  reviews: [],
  photos: {
    hero: '',
    about: '',
    clean: '',
    camera: '',
    gallery: [],
  },
};

test('active clientConfig satisfies required schema shape', () => {
  assert.equal(typeof clientConfig.demoMode, 'boolean');
  assert.ok(clientConfig.companyName.trim().length > 0);
  assert.ok(clientConfig.city.trim().length > 0);
  assert.ok(clientConfig.state.trim().length > 0);
  assert.ok(clientConfig.county.trim().length > 0);
  assert.ok(clientConfig.phoneNumber.trim().length > 0);
  assert.ok(clientConfig.email.includes('@'));
  assert.ok(clientConfig.streetAddress.trim().length > 0);
  assert.ok(clientConfig.officeHours.trim().length > 0);
  assert.ok(clientConfig.emergencyHours.trim().length > 0);
  assert.ok(clientConfig.timezone.trim().length > 0);

  assert.ok(Array.isArray(clientConfig.serviceAreas));
  assert.ok(clientConfig.serviceAreas.length > 0);
  for (const area of clientConfig.serviceAreas) {
    assert.ok(area.name.trim().length > 0);
    assert.ok(area.zipCodes.trim().length > 0);
    if (area.etaMinutes !== undefined) assert.equal(typeof area.etaMinutes, 'number');
    assert.ok(area.insight.trim().length > 0);
    assert.equal(typeof area.mapX, 'number');
    assert.equal(typeof area.mapY, 'number');
  }

  assert.ok(Array.isArray(clientConfig.reviews));
  assert.equal(typeof clientConfig.photos.hero, 'string');
  assert.equal(typeof clientConfig.photos.about, 'string');
  assert.equal(typeof clientConfig.photos.clean, 'string');
  assert.equal(typeof clientConfig.photos.camera, 'string');
  assert.ok(Array.isArray(clientConfig.photos.gallery));
});

test('formatTelHref formats US phone numbers cleanly', () => {
  assert.equal(formatTelHref('(903) 555-0142'), 'tel:+19035550142');
  assert.equal(formatTelHref('1-555-234-5678'), 'tel:+15552345678');
});

test('validatePhone rejects empty/short inputs and formats valid 10-digit numbers', () => {
  assert.equal(validatePhone('').valid, false);
  assert.equal(validatePhone('555-123').valid, false);
  const valid = validatePhone('9035550188');
  assert.equal(valid.valid, true);
  assert.equal(valid.formatted, '(903) 555-0188');
});

test('validateEmail handles optional blank and catches malformed addresses', () => {
  assert.equal(validateEmail('', false).valid, true);
  assert.equal(validateEmail('', true).valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('homeowner@example.com').valid, true);
});

test('calculateEstimateRange adjusts accurately for tank size and emergency urgency', () => {
  const standard = calculateEstimateRange({
    serviceId: 'septic-pumping',
    tankSize: '1000-gal',
    urgency: 'routine-schedule',
  });
  const large = calculateEstimateRange({
    serviceId: 'septic-pumping',
    tankSize: '1500-plus',
    urgency: 'routine-schedule',
  });
  const emergency = calculateEstimateRange({
    serviceId: 'septic-pumping',
    tankSize: '1000-gal',
    urgency: 'emergency-now',
  });

  assert.equal(standard.min, 325);
  assert.equal(large.min > standard.min, true);
  assert.equal(emergency.min, standard.min + 75);
  assert.match(standard.label, /^\$325 – \$465$/);
});

test('validateEstimateStep enforces required fields on each step', () => {
  const emptyForm: EstimateFormState = {
    serviceId: 'septic-pumping',
    urgency: 'emergency-now',
    tankSize: 'unknown',
    serviceArea: '',
    address: '',
    fullName: '',
    phone: '',
    email: 'bad-email',
    notes: '',
  };

  const step2Errors = validateEstimateStep(2, emptyForm);
  assert.ok(step2Errors.serviceArea);
  assert.ok(step2Errors.address);

  const step3Errors = validateEstimateStep(3, emptyForm);
  assert.ok(step3Errors.fullName);
  assert.ok(step3Errors.phone);
  assert.ok(step3Errors.email);

  const validStep3 = validateEstimateStep(3, {
    ...emptyForm,
    fullName: 'Jordan Smith',
    phone: '(903) 555-0188',
    email: 'jordan@example.com',
  });
  assert.deepEqual(validStep3, {});
});

test('parseLeadingMetric parses numeric counter values cleanly and returns null on empty', () => {
  assert.deepEqual(parseLeadingMetric('2,500+'), { numeric: 2500, suffix: '+' });
  assert.deepEqual(parseLeadingMetric('18+'), { numeric: 18, suffix: '+' });
  assert.equal(parseLeadingMetric(''), null);
  assert.equal(parseLeadingMetric(undefined), null);
});

test('getTankSizingRecommendation returns sensible tank capacity and honors optional stateNote', () => {
  const smallHome = getTankSizingRecommendation(2, 2, 'Custom regional soil guidance.');
  const largeHome = getTankSizingRecommendation(5, 6);
  assert.equal(smallHome.recommendedGallons, '900 gal');
  assert.equal(smallHome.note, 'Custom regional soil guidance.');
  assert.equal(largeHome.recommendedGallons, '1,500 gal');
  assert.equal(largeHome.pumpIntervalYears, 'Every 2–3 years');
});

test('dispatch chatbot runs complete 3-step triage in live mode', () => {
  const s0 = createInitialBotState(TEST_CONFIG);
  assert.equal(s0.step, 'topic');
  assert.match(s0.messages[0].text, /Tyler, TX/);
  assert.equal(getQuickRepliesForStep(s0, TEST_CONFIG).length, 4);

  const s1 = processBotInput(s0, 'Emergency Backup', TEST_CONFIG, {
    serviceId: 'emergency-backup',
  });
  assert.equal(s1.step, 'urgency');

  const s2 = processBotInput(s1, 'Active Backup / Right Now', TEST_CONFIG, {
    urgency: 'emergency-now',
  });
  assert.equal(s2.step, 'location');
  assert.equal(getQuickRepliesForStep(s2, TEST_CONFIG).length, 2);

  const s3 = processBotInput(s2, 'Lindale', TEST_CONFIG);
  assert.equal(s3.step, 'phone');

  const s3Invalid = processBotInput(s3, '123', TEST_CONFIG);
  assert.equal(s3Invalid.step, 'phone');

  const s4 = processBotInput(s3Invalid, '9035550188', TEST_CONFIG, {
    ticketSeed: 4821,
  });
  assert.equal(s4.step, 'confirmed');
  assert.equal(s4.phone, '(903) 555-0188');
  assert.equal(s4.ticketId, 'TYL-4821');
  assert.equal(generateDispatchTicket('Tyler, TX', 4821), 'TYL-4821');
});

test('dispatch chatbot omits fake ticket and 10-minute promise when demoMode is enabled', () => {
  const demoConfig: ClientConfig = { ...TEST_CONFIG, demoMode: true };
  let state = createInitialBotState(demoConfig);
  state = processBotInput(state, 'Schedule Tank Pumping', demoConfig, {
    serviceId: 'septic-pumping',
  });
  state = processBotInput(state, 'Routine / This Week', demoConfig, {
    urgency: 'routine-schedule',
  });
  state = processBotInput(state, 'Tyler', demoConfig);
  state = processBotInput(state, '9035550188', demoConfig);

  assert.equal(state.step, 'confirmed');
  assert.equal(state.ticketId, null);
  const lastMsg = state.messages[state.messages.length - 1];
  assert.equal(lastMsg.meta?.isDemo, true);
  assert.equal(lastMsg.meta?.ticketId, undefined);
  assert.ok(lastMsg.text.includes(DEMO_DISPATCH_NOTICE));
  assert.equal(lastMsg.text.includes('within 10 minutes'), false);
});

test('optional service promises are empty unless supplied in config', async () => {
  const { getServices, getComparisonRows } = await import('./siteData');
  const bare: ClientConfig = { ...TEST_CONFIG, guarantees: [], serviceWarranties: {} };
  assert.ok(getServices(bare).every(service => !service.warranty));
  assert.deepEqual(getComparisonRows(bare), []);
  const configured: ClientConfig = { ...bare, guarantees: ['Verified commitment'], serviceWarranties: { 'septic-pumping': 'Verified warranty' } };
  assert.equal(getServices(configured).find(service => service.id === 'septic-pumping')?.warranty, 'Verified warranty');
  assert.equal(getComparisonRows(configured)[0].us, 'Verified commitment');
});
