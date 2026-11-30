import test from 'node:test';
import assert from 'node:assert/strict';
import clientConfig from '../src/config/clientConfig';
import {
  calculateEstimateRange,
  formatTelHref,
  generateDispatchTicket,
  getTankSizingRecommendation,
  validateEmail,
  validateEstimateStep,
  validatePhone,
  type EstimateFormState,
} from './septicLogic';
import {
  createInitialBotState,
  getQuickRepliesForStep,
  processBotInput,
} from './dispatchBot';

test('clientConfig exposes all required 60-second rebranding fields', () => {
  assert.equal(clientConfig.companyName, 'Ocala Premier Septic & Drain');
  assert.equal(clientConfig.city, 'Ocala, FL');
  assert.deepEqual(clientConfig.serviceAreas, [
    'Ocala',
    'Belleview',
    'Silver Springs',
    'Dunnellon',
    'The Villages',
  ]);
  assert.equal(clientConfig.phoneNumber, '(352) 555-0194');
  assert.equal(clientConfig.email, 'dispatch@ocalapremierseptic.com');
  assert.equal(clientConfig.yearsInBusiness, '18+');
  assert.equal(clientConfig.googleRating, '4.9');
  assert.equal(clientConfig.reviewCount, '140+');
});

test('formatTelHref formats US phone numbers cleanly', () => {
  assert.equal(formatTelHref('(352) 555-0194'), 'tel:+13525550194');
  assert.equal(formatTelHref('1-352-555-0194'), 'tel:+13525550194');
});

test('validatePhone rejects empty/short inputs and formats valid 10-digit numbers', () => {
  assert.equal(validatePhone('').valid, false);
  assert.equal(validatePhone('352-555').valid, false);
  const valid = validatePhone('3525550188');
  assert.equal(valid.valid, true);
  assert.equal(valid.formatted, '(352) 555-0188');
});

test('validateEmail handles optional blank and catches malformed addresses', () => {
  assert.equal(validateEmail('', false).valid, true);
  assert.equal(validateEmail('', true).valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('homeowner@ocala.com').valid, true);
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
    fullName: 'Robert Halstead',
    phone: '(352) 555-0188',
    email: 'robert@example.com',
  });
  assert.deepEqual(validStep3, {});
});

test('getTankSizingRecommendation returns sensible tank capacity and pump frequency', () => {
  const smallHome = getTankSizingRecommendation(2, 2);
  const largeHome = getTankSizingRecommendation(5, 6);
  assert.equal(smallHome.recommendedGallons, '900 gal');
  assert.equal(largeHome.recommendedGallons, '1,500 gal');
  assert.equal(largeHome.pumpIntervalYears, 'Every 2–3 years');
});

test('dispatch chatbot runs complete 3-step triage and outputs clientConfig city confirmation', () => {
  const s0 = createInitialBotState(clientConfig);
  assert.equal(s0.step, 'topic');
  assert.match(s0.messages[0].text, /Ocala, FL/);
  assert.equal(getQuickRepliesForStep(s0, clientConfig).length, 4);

  // User clicks Emergency Backup
  const s1 = processBotInput(s0, 'Emergency Backup', clientConfig, {
    serviceId: 'emergency-backup',
  });
  assert.equal(s1.step, 'urgency');
  assert.equal(s1.serviceId, 'emergency-backup');

  // Step 1: urgency
  const s2 = processBotInput(s1, 'Active Backup / Right Now', clientConfig, {
    urgency: 'emergency-now',
  });
  assert.equal(s2.step, 'location');
  assert.equal(getQuickRepliesForStep(s2, clientConfig).length, 5);

  // Step 2: location
  const s3 = processBotInput(s2, 'Belleview', clientConfig);
  assert.equal(s3.step, 'phone');
  assert.equal(s3.location, 'Belleview');

  // Step 3a: invalid phone stays on phone step
  const s3Invalid = processBotInput(s3, '123', clientConfig);
  assert.equal(s3Invalid.step, 'phone');

  // Step 3b: valid phone completes dispatch alert
  const s4 = processBotInput(s3Invalid, '3525550188', clientConfig, {
    ticketSeed: 4821,
  });
  assert.equal(s4.step, 'confirmed');
  assert.equal(s4.phone, '(352) 555-0188');
  assert.equal(s4.ticketId, 'OCA-4821');
  const lastMsg = s4.messages[s4.messages.length - 1];
  assert.equal(
    lastMsg.text,
    'Got it! Our on-call technician in Ocala, FL has received your priority dispatch alert and will text/call you within 10 minutes.'
  );
  assert.equal(generateDispatchTicket('Ocala, FL', 4821), 'OCA-4821');
});
