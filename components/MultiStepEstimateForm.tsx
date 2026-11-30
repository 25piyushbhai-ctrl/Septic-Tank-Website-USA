'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { DEMO_DISPATCH_NOTICE } from '@/lib/dispatchBot';
import {
  calculateEstimateRange,
  formatTelHref,
  generateDispatchTicket,
  validateEstimateStep,
  validatePhone,
  type EstimateFormState,
  type ServiceId,
  type TankSizeOption,
  type UrgencyOption,
} from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';

const TANK_SIZE_OPTIONS: {
  value: TankSizeOption;
  label: string;
  detail: string;
}[] = [
  { value: 'unknown', label: 'Not Sure', detail: 'We measure on site' },
  { value: '750-gal', label: '750–900 gal', detail: '1–2 bedroom home' },
  { value: '1000-gal', label: '1,000–1,050 gal', detail: 'Standard 3 bedroom' },
  { value: '1250-gal', label: '1,200–1,250 gal', detail: '4 bedroom home' },
  {
    value: '1500-plus',
    label: '1,500+ gal / Commercial',
    detail: 'Large home or business',
  },
];

const URGENCY_OPTIONS: { value: UrgencyOption; label: string; sub: string }[] = [
  {
    value: 'emergency-now',
    label: 'Emergency Dispatch (Right Now)',
    sub: clientConfig.avgEmergencyEtaMinutes
      ? `Active backup, alarm, or surfacing sewage · ~${clientConfig.avgEmergencyEtaMinutes} min avg ETA`
      : 'Active backup, alarm, or surfacing sewage · Priority 24/7 dispatch',
  },
  {
    value: 'within-24h',
    label: 'Same-Day / Next 24 Hours',
    sub: 'Slow drains, gurgling pipes, or outdoor odors',
  },
  {
    value: 'routine-schedule',
    label: 'Flexible Scheduling (This Week)',
    sub: 'Routine pumping, inspection, or preventive maintenance',
  },
];

interface SubmittedDispatchRecord {
  ticketId: string | null;
  serviceTitle: string;
  urgencyLabel: string;
  tankSizeLabel: string;
  serviceArea: string;
  address: string;
  fullName: string;
  phone: string;
  estimateLabel: string;
  submittedAt: string;
}

const STORAGE_KEY = 'septic_demo_last_dispatch_v1';
const STORAGE_EVENT = 'septic-dispatch-storage-change';

function subscribeToSavedDispatch(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSavedDispatchSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function MultiStepEstimateForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dismissedSaved, setDismissedSaved] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedDispatchRecord | null>(null);

  const initialServiceParam = searchParams.get('service') as ServiceId | null;
  const initialAreaParam = searchParams.get('area');

  const savedRaw = React.useSyncExternalStore(
    subscribeToSavedDispatch,
    getSavedDispatchSnapshot,
    () => null
  );

  const savedRecord: SubmittedDispatchRecord | null = React.useMemo(() => {
    if (dismissedSaved || initialServiceParam || !savedRaw) return null;
    try {
      const parsed = JSON.parse(savedRaw) as SubmittedDispatchRecord;
      return parsed?.fullName ? parsed : null;
    } catch {
      return null;
    }
  }, [dismissedSaved, initialServiceParam, savedRaw]);

  const confirmation = submittedRecord ?? savedRecord;

  const validInitialService = SERVICES.some((s) => s.id === initialServiceParam)
    ? (initialServiceParam as ServiceId)
    : 'septic-pumping';

  const areaNames = clientConfig.serviceAreas.map((a) => a.name);
  const validInitialArea =
    initialAreaParam && areaNames.includes(initialAreaParam)
      ? initialAreaParam
      : areaNames[0] ?? clientConfig.city;

  const [form, setForm] = useState<EstimateFormState>({
    serviceId: validInitialService,
    urgency:
      validInitialService === 'emergency-backup'
        ? 'emergency-now'
        : 'within-24h',
    tankSize: 'unknown',
    serviceArea: validInitialArea,
    address: '',
    fullName: '',
    phone: '',
    email: '',
    notes: '',
  });

  const estimate = calculateEstimateRange({
    serviceId: form.serviceId,
    tankSize: form.tankSize,
    urgency: form.urgency,
  });

  const updateField = <K extends keyof EstimateFormState>(
    key: K,
    value: EstimateFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleNext = () => {
    const stepErrors = validateEstimateStep(step, form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => (prev === 1 ? 2 : 3));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stepErrors = validateEstimateStep(3, form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    const formattedPhone = validatePhone(form.phone).formatted;
    const serviceTitle =
      SERVICES.find((s) => s.id === form.serviceId)?.title ?? 'Septic Service';
    const urgencyLabel =
      URGENCY_OPTIONS.find((u) => u.value === form.urgency)?.label ??
      'Standard Service';
    const tankSizeLabel =
      TANK_SIZE_OPTIONS.find((t) => t.value === form.tankSize)?.label ??
      'Not Sure';

    const record: SubmittedDispatchRecord = {
      ticketId: clientConfig.demoMode
        ? null
        : generateDispatchTicket(clientConfig.city),
      serviceTitle,
      urgencyLabel,
      tankSizeLabel,
      serviceArea: form.serviceArea,
      address: form.address.trim(),
      fullName: form.fullName.trim(),
      phone: formattedPhone,
      estimateLabel: estimate.label,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage write issues
    }

    setErrors({});
    setDismissedSaved(false);
    setSubmittedRecord(record);
  };

  const handleStartNew = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore
    }
    setDismissedSaved(true);
    setSubmittedRecord(null);
    setStep(1);
    setForm((prev) => ({
      ...prev,
      address: '',
      fullName: '',
      phone: '',
      email: '',
      notes: '',
    }));
  };

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2
              className="h-6 w-6 text-emerald-600"
              aria-hidden="true"
            />
          </div>
          <div>
            {!clientConfig.demoMode && confirmation.ticketId && (
              <p className="font-mono text-xs font-semibold text-emerald-700">
                Dispatch Ticket #{confirmation.ticketId} · Logged at{' '}
                {confirmation.submittedAt}
              </p>
            )}
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              {clientConfig.demoMode
                ? 'Estimate Request Preview'
                : 'Priority Estimate Request Received'}
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              Thank you,{' '}
              <span className="font-semibold text-slate-900">
                {confirmation.fullName}
              </span>
              .{' '}
              {clientConfig.demoMode ? (
                <>
                  Below is the estimate summary prepared for{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {confirmation.phone}
                  </span>
                  .
                </>
              ) : (
                <>
                  Our on-call dispatcher in {clientConfig.city} has your details
                  and will text or call{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {confirmation.phone}
                  </span>{' '}
                  shortly with your confirmed flat-rate arrival window.
                </>
              )}
            </p>
          </div>
        </div>

        {clientConfig.demoMode && (
          <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-start gap-2.5 text-sm font-medium text-sky-950">
            <Info
              className="h-4 w-4 text-sky-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{DEMO_DISPATCH_NOTICE}</span>
          </div>
        )}

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-600">Requested Service</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {confirmation.serviceTitle}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Estimated Flat-Rate Range</p>
            <p className="font-mono text-base font-bold text-sky-700 mt-0.5 tabular-nums">
              {confirmation.estimateLabel}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Urgency Level</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {confirmation.urgencyLabel}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Tank Size</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {confirmation.tankSizeLabel}
            </p>
          </div>
          <div className="sm:col-span-2 pt-3 border-t border-slate-200">
            <p className="text-xs text-slate-600">Property Location</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {confirmation.address} ({confirmation.serviceArea})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <a
            href={formatTelHref(clientConfig.phoneNumber)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Need Immediate Voice Help? Call {clientConfig.phoneNumber}
            </span>
          </a>
          <button
            type="button"
            onClick={handleStartNew}
            className="text-sm font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Step Header & Live Estimate Bar */}
      <div className="bg-slate-900 text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Step {step} of 3 · Instant Estimate Request
          </p>
          <h2 className="font-display text-xl font-bold mt-0.5">
            {step === 1
              ? 'Select Service & Urgency'
              : step === 2
                ? 'Tank Size & Property Location'
                : 'Where Should We Send Your Quote?'}
          </h2>
        </div>

        <div className="sm:text-right border-t sm:border-t-0 border-slate-800 pt-3 sm:pt-0">
          <p className="text-[11px] text-slate-300">Live Ballpark Flat-Rate</p>
          <p className="font-mono text-xl font-bold text-sky-400 tabular-nums">
            {estimate.label}
          </p>
        </div>
      </div>

      {/* Stepper Indicator */}
      <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-semibold">
        {[
          { num: 1 as const, title: '1. Service & Urgency' },
          { num: 2 as const, title: '2. Property & Tank' },
          { num: 3 as const, title: '3. Contact Details' },
        ].map((item) => {
          const isCurrent = step === item.num;
          const isCompleted = step > item.num;
          return (
            <div
              key={item.num}
              className={`px-4 py-3 border-b-2 transition-colors truncate ${
                isCurrent
                  ? 'border-sky-600 text-slate-950 bg-white'
                  : isCompleted
                    ? 'border-emerald-500 text-emerald-700'
                    : 'border-transparent text-slate-600'
              }`}
            >
              {item.title}
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <span className="block text-sm font-semibold text-slate-900 mb-2">
                What septic service do you need?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((service) => {
                  const selected = form.serviceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => updateField('serviceId', service.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        selected
                          ? 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-600/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-slate-900">
                          {service.title}
                        </span>
                        <span className="font-mono text-xs font-semibold text-sky-700 shrink-0 tabular-nums">
                          From {service.startingPrice}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {service.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-slate-900 mb-2">
                How urgent is your request?
              </span>
              <div className="space-y-2.5">
                {URGENCY_OPTIONS.map((opt) => {
                  const selected = form.urgency === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField('urgency', opt.value)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        selected
                          ? opt.value === 'emergency-now'
                            ? 'border-[#EA580C] bg-orange-50/60 ring-2 ring-[#EA580C]/20'
                            : 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-600/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                          {opt.value === 'emergency-now' && (
                            <AlertTriangle
                              className="h-4 w-4 text-[#EA580C] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{opt.label}</span>
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">{opt.sub}</p>
                      </div>
                      <span
                        className={`h-4 w-4 rounded-full border-2 mt-0.5 shrink-0 ${
                          selected
                            ? opt.value === 'emergency-now'
                              ? 'border-[#EA580C] bg-[#EA580C]'
                              : 'border-sky-600 bg-sky-600'
                            : 'border-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="block text-sm font-semibold text-slate-900 mb-2">
                Approximate Tank Size (if known)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {TANK_SIZE_OPTIONS.map((opt) => {
                  const selected = form.tankSize === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField('tankSize', opt.value)}
                      className={`text-left px-3.5 py-3 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        selected
                          ? 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-600/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <p className="font-mono text-sm font-semibold text-slate-900">
                        {opt.label}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {opt.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="est-area"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Service Area
                </label>
                <select
                  id="est-area"
                  value={form.serviceArea}
                  onChange={(e) => updateField('serviceArea', e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                >
                  {clientConfig.serviceAreas.map((area) => (
                    <option key={area.name} value={area.name}>
                      {area.name}
                    </option>
                  ))}
                </select>
                {errors.serviceArea && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.serviceArea}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="est-address"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Property Street Address
                </label>
                <input
                  id="est-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="123 Main Street"
                  aria-invalid={Boolean(errors.address)}
                  className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    errors.address
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20'
                      : 'border-slate-300 focus:border-sky-600 focus:ring-sky-600/20'
                  }`}
                />
                {errors.address && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.address}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="est-name"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="est-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20'
                      : 'border-slate-300 focus:border-sky-600 focus:ring-sky-600/20'
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="est-phone"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Mobile Phone (for Quote &amp; Updates)
                </label>
                <input
                  id="est-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder={clientConfig.phoneNumber}
                  aria-invalid={Boolean(errors.phone)}
                  className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20'
                      : 'border-slate-300 focus:border-sky-600 focus:ring-sky-600/20'
                  }`}
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="est-email"
                className="block text-sm font-semibold text-slate-900 mb-1.5"
              >
                Email Address{' '}
                <span className="text-slate-600 font-normal">
                  (Optional — for digital invoice &amp; report)
                </span>
              </label>
              <input
                id="est-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-sky-600 focus:ring-sky-600/20'
                }`}
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="est-notes"
                className="block text-sm font-semibold text-slate-900 mb-1.5"
              >
                Symptoms or Gate / Access Notes{' '}
                <span className="text-slate-600 font-normal">(Optional)</span>
              </label>
              <textarea
                id="est-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Describe any symptoms, tank lid location, or gate access instructions..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
              />
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 flex items-start gap-2.5">
              <ShieldCheck
                className="h-4 w-4 text-sky-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{estimate.emergencyNote}</span>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep((prev) => (prev === 3 ? 2 : 1));
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <Clock
                className="h-3.5 w-3.5 text-sky-600 shrink-0"
                aria-hidden="true"
              />
              <span>Takes under 45 seconds</span>
            </div>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              <span>Continue to Step {step + 1}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold shadow-xs transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
            >
              <span>Get My Instant Estimate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
