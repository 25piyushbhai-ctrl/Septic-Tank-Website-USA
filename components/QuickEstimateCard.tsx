'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { DEMO_DISPATCH_NOTICE } from '@/lib/dispatchBot';
import {
  calculateEstimateRange,
  generateDispatchTicket,
  validatePhone,
  type ServiceId,
} from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';
import { PhotoFrame } from './PhotoFrame';

export function QuickEstimateCard() {
  const defaultArea = clientConfig.serviceAreas[0]?.name ?? clientConfig.city;
  const [serviceId, setServiceId] = useState<ServiceId>('septic-pumping');
  const [area, setArea] = useState<string>(defaultArea);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    ticketId: string | null;
    estimateLabel: string;
    formattedPhone: string;
    serviceTitle: string;
    area: string;
  } | null>(null);

  const liveRange = calculateEstimateRange({
    serviceId,
    urgency: serviceId === 'emergency-backup' ? 'emergency-now' : 'within-24h',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validatePhone(phone);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid 10-digit phone number.');
      return;
    }
    setError(null);
    const serviceObj = SERVICES.find((s) => s.id === serviceId);
    setSubmitted({
      ticketId: clientConfig.demoMode
        ? null
        : generateDispatchTicket(clientConfig.city),
      estimateLabel: liveRange.label,
      formattedPhone: check.formatted,
      serviceTitle: serviceObj?.title ?? 'Septic Service',
      area,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg overflow-hidden flex flex-col h-full">
      {/* Fleet Visual + Dispatch Status Overlay */}
      <div className="relative h-52 sm:h-56 w-full bg-slate-900 overflow-hidden shrink-0">
        <PhotoFrame
          src={clientConfig.photos.hero}
          alt={`${clientConfig.companyName} septic service truck serving ${clientConfig.city}`}
          sizes="(max-width: 1024px) 100vw, 45vw"
          priority
          placeholderKind="fleet"
          placeholderLabel={`${clientConfig.companyName} Fleet Photo`}
          className="h-full w-full"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-3 text-white">
          <div>
            <p className="text-xs font-medium text-sky-300 flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Local Service in {clientConfig.city}</span>
            </p>
            {clientConfig.crewCount && (
              <p className="font-display text-base font-bold leading-snug mt-0.5">
                {clientConfig.crewCount} Ready for Dispatch
              </p>
            )}
          </div>
          {typeof clientConfig.avgEmergencyEtaMinutes === 'number' &&
            clientConfig.avgEmergencyEtaMinutes > 0 && (
              <div className="text-right shrink-0">
                <p className="text-[11px] text-slate-300">Avg. Arrival</p>
                <p className="font-mono text-sm font-bold text-white tabular-nums">
                  {clientConfig.avgEmergencyEtaMinutes} min
                </p>
              </div>
            )}
        </div>
      </div>

      {/* Quick-Estimate Mini-Form */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        {submitted ? (
          <div className="space-y-4 my-auto" role="status" aria-live="polite">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {clientConfig.demoMode
                    ? 'Estimate Preview Ready'
                    : 'Priority Estimate Reserved'}
                </h3>
                {clientConfig.demoMode ? (
                  <p className="text-sm text-slate-600 mt-1">
                    Previewing a callback request to{' '}
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {submitted.formattedPhone}
                    </span>{' '}
                    for {submitted.area}.
                  </p>
                ) : (
                  <p className="text-sm text-slate-600 mt-1">
                    {submitted.ticketId && (
                      <>
                        Dispatch Ticket{' '}
                        <span className="font-mono font-semibold text-slate-900">
                          #{submitted.ticketId}
                        </span>{' '}
                        is with our {clientConfig.city} team.{' '}
                      </>
                    )}
                    Our dispatcher will text or call{' '}
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {submitted.formattedPhone}
                    </span>{' '}
                    shortly.
                  </p>
                )}
              </div>
            </div>

            {clientConfig.demoMode && (
              <div className="rounded-lg bg-sky-50 border border-sky-200 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-sky-900">
                <Info className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{DEMO_DISPATCH_NOTICE}</span>
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-600">Service</span>
                <span className="font-semibold text-slate-900 text-right">
                  {submitted.serviceTitle}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-600">Area</span>
                <span className="font-semibold text-slate-900">
                  {submitted.area}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                <span className="text-slate-600 font-medium">
                  Estimated Flat-Rate Range
                </span>
                <span className="font-mono text-base font-bold text-sky-700 tabular-nums">
                  {submitted.estimateLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setPhone('');
              }}
              className="text-xs font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              Calculate another estimate
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Instant Flat-Rate Estimate
              </h2>
              <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                Est. {liveRange.label}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="hero-service"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Service Needed
                </label>
                <select
                  id="hero-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value as ServiceId)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-area"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Service Area
                </label>
                <select
                  id="hero-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
                >
                  {clientConfig.serviceAreas.map((cityArea) => (
                    <option key={cityArea.name} value={cityArea.name}>
                      {cityArea.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="hero-phone"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Callback Phone Number
              </label>
              <input
                id="hero-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={clientConfig.phoneNumber}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'hero-phone-error' : undefined}
                className={`w-full h-10 px-3 rounded-lg border text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  error
                    ? 'border-red-500 focus:border-red-600 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-sky-600 focus:ring-sky-600/20'
                }`}
              />
              {error && (
                <p
                  id="hero-phone-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.99] text-white text-sm font-semibold shadow-xs transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
            >
              <span>Lock In Free Quote</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <div className="flex items-center justify-between gap-2 pt-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                <span>Fast local callback</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-sky-600 shrink-0"
                  aria-hidden="true"
                />
                <span>No obligation · Upfront pricing</span>
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
