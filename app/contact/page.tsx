import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  AlertTriangle,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { MultiStepEstimateForm } from '@/components/MultiStepEstimateForm';
import { ServiceAreaMap } from '@/components/ServiceAreaMap';

export const metadata: Metadata = {
  title: '24/7 Emergency Dispatch & Free Quote',
  description: `Request an instant flat-rate septic estimate or call ${clientConfig.phoneNumber} for 24/7 emergency dispatch in ${clientConfig.city} and ${clientConfig.county}.`,
};

export default function ContactPage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);
  const areaNames = clientConfig.serviceAreas
    .map((area) => area.name)
    .join(', ');
  const hasAvgEta =
    typeof clientConfig.avgEmergencyEtaMinutes === 'number' &&
    clientConfig.avgEmergencyEtaMinutes > 0;
  const licenseNumber = clientConfig.licenseNumber?.trim();
  const insuranceCoverage = clientConfig.insuranceCoverage?.trim();

  const trustDetails = [
    `Licensed & Insured in ${clientConfig.state}`,
    licenseNumber || null,
    insuranceCoverage || null,
  ].filter(Boolean);

  return (
    <>
      {/* High-Priority Emergency Banner */}
      <section className="bg-[#EA580C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <AlertTriangle
              className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0 text-white"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base font-semibold leading-snug">
              Active sewage backup or lift-station alarm in {clientConfig.city}?{' '}
              {hasAvgEta
                ? `Skip the form for immediate ${clientConfig.avgEmergencyEtaMinutes}-minute average priority dispatch.`
                : 'Skip the form for immediate 24/7 priority dispatch.'}
            </p>
          </div>
          <a
            href={telHref}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-lg bg-slate-950 hover:bg-slate-900 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#EA580C]"
          >
            <Phone
              className="h-4 w-4 text-sky-400 shrink-0"
              aria-hidden="true"
            />
            <span>Call {clientConfig.phoneNumber} Now</span>
          </a>
        </div>
      </section>

      {/* Main Dispatch & Estimate Workspace */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-2.5">
            <p className="text-sm font-semibold text-sky-700">
              24/7 Emergency Dispatch &amp; Online Booking
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 text-balance">
              Get Your Instant Flat-Rate Estimate in {clientConfig.city}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Answer 3 quick questions below to see your live ballpark price
              range and request the next available technician in {areaNames}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Multi-Step Interactive Estimate Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 text-sm text-slate-600">
                    Loading instant estimate form...
                  </div>
                }
              >
                <MultiStepEstimateForm />
              </Suspense>
            </div>

            {/* Direct Dispatch Info, Business Hours & Service Area Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Direct Dispatch &amp; Business Hours
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-4 w-4 text-[#EA580C] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-600">
                        24/7 Emergency Line
                      </p>
                      <a
                        href={telHref}
                        className="font-mono text-base font-bold text-slate-950 hover:text-sky-700 transition-colors tabular-nums rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        {clientConfig.phoneNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="h-4 w-4 text-sky-600 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-600">
                        Dispatch &amp; Reports Email
                      </p>
                      <a
                        href={`mailto:${clientConfig.email}`}
                        className="font-medium text-slate-900 hover:text-sky-700 transition-colors break-all rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        {clientConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="h-4 w-4 text-sky-600 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-600">Operating Hours</p>
                      <p className="font-semibold text-slate-900">
                        {clientConfig.emergencyHours}
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        Office &amp; Routine Scheduling:{' '}
                        {clientConfig.officeHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-4 w-4 text-sky-600 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-slate-600">Local Fleet Yard</p>
                      <p className="text-slate-800">
                        {clientConfig.streetAddress}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
                  <ShieldCheck
                    className="h-4 w-4 text-sky-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {trustDetails.join(' · ')}. Every on-site estimate is 100%
                    upfront with zero obligation.
                  </span>
                </div>
              </div>

              <ServiceAreaMap />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
