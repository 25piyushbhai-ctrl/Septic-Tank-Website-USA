import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText, Info } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${clientConfig.companyName} in ${clientConfig.city}. Review online estimate terms, scheduling guidelines, and service policies.`,
};

export default function TermsOfServicePage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Service Terms</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Terms of Service
            </h1>
            <p className="text-sm text-slate-600">
              {clientConfig.companyName} · {clientConfig.city}
            </p>
          </header>

          {clientConfig.demoMode && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
              <Info
                className="h-4 w-4 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                <strong>Demo Preview Notice:</strong> This website is currently
                in demo preview mode prepared for {clientConfig.companyName}.
                Online estimate ranges and dispatch requests are simulated in
                the browser for preview purposes. Review and update these terms
                with your company policies before going live.
              </p>
            </div>
          )}

          <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                1. Online Estimates vs. On-Site Quotes
              </h2>
              <p>
                Price ranges shown on this website—including the instant
                estimate calculator and dispatch assistant—are non-binding
                ballpark estimates for informational purposes. Final flat-rate
                pricing is confirmed on site by a technician from{' '}
                {clientConfig.companyName} after verifying tank capacity, access
                depth, and site conditions, before any work begins.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                2. Scheduling, Site Access &amp; Safety
              </h2>
              <p>
                Customers are responsible for providing safe driveway access for
                vacuum service vehicles, securing pets, and disclosing any known
                underground utilities, irrigation lines, or structures near the
                septic tank or drain field prior to service.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                3. Emergency Dispatch Availability
              </h2>
              <p>
                Estimated arrival times across {clientConfig.county} are
                averages and may vary based on weather, road conditions, and
                active emergency call volume. For urgent backups or lift-station
                alarms, please call{' '}
                <a
                  href={telHref}
                  className="font-mono font-semibold text-sky-700 hover:underline"
                >
                  {clientConfig.phoneNumber}
                </a>{' '}
                directly.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                4. Workmanship &amp; Governing Law
              </h2>
              <p>
                All written warranties and service agreements provided on site
                govern the specific work performed. These website terms are
                governed by the laws of the State of {clientConfig.state}.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                5. Questions &amp; Contact Information
              </h2>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1">
                <p className="font-semibold text-slate-950">
                  {clientConfig.companyName}
                </p>
                <p>{clientConfig.streetAddress}</p>
                <p>
                  Phone:{' '}
                  <a
                    href={telHref}
                    className="font-mono font-semibold text-sky-700 hover:underline"
                  >
                    {clientConfig.phoneNumber}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${clientConfig.email}`}
                    className="font-medium text-sky-700 hover:underline"
                  >
                    {clientConfig.email}
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
