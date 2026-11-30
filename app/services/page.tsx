import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';
import { ServiceIcon } from '@/components/ServiceIcon';
import { RevealSection } from '@/components/RevealSection';
import { TankSizingCalculator } from '@/components/TankSizingCalculator';
import { HeroQuoteTrigger } from '@/components/HeroQuoteTrigger';
import { PhotoFrame } from '@/components/PhotoFrame';

export const metadata: Metadata = {
  title: 'Septic Services & Flat-Rate Pricing',
  description: `Detailed breakdown of septic tank pumping, 24/7 emergency backup repair, drain field installation, real estate inspections, grease traps, and camera scoping in ${clientConfig.city}.`,
};

export default function ServicesPage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-sky-400">
              Transparent Flat-Rate Pricing · {clientConfig.city}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
              Complete Septic &amp; Wastewater Services Built for{' '}
              {clientConfig.city} Homes
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Every service starts with an honest diagnostic and a written
              flat-rate price before we begin. Explore warning signs, what is
              included, and starting rates below.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>24/7 Dispatch: {clientConfig.phoneNumber}</span>
              </a>
              <HeroQuoteTrigger
                label="Ask Dispatch Assistant"
                className="!bg-slate-900 !border-slate-700 !text-white hover:!bg-slate-800"
              />
            </div>
          </div>

          {/* Quick Jump Strip */}
          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span className="font-mono text-sky-400">
                  {service.number}.
                </span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Breakdown of All 6 Services */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES.map((service) => {
            const mediaConfig =
              service.id === 'camera-inspection'
                ? {
                    src: clientConfig.photos.camera,
                    kind: 'camera' as const,
                    label: 'Camera Inspection Equipment',
                  }
                : service.id === 'drain-field'
                  ? {
                      src: clientConfig.photos.clean,
                      kind: 'yard' as const,
                      label: 'Drain Field & Yard Restoration',
                    }
                  : null;

            return (
              <RevealSection key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs"
                >
                  {/* Top Bar */}
                  <div className="px-6 sm:px-8 py-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50/70">
                    <div className="flex items-start gap-4">
                      <div
                        className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${
                          service.id === 'emergency-backup'
                            ? 'bg-orange-100 text-[#EA580C]'
                            : 'bg-slate-900 text-sky-400'
                        }`}
                      >
                        <ServiceIcon id={service.id} className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-sky-700">
                          Service {service.number} · {service.warranty}
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mt-0.5">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 lg:text-right">
                      <div>
                        <p className="text-xs text-slate-600">Typical Time</p>
                        <p className="font-mono text-sm font-semibold text-slate-900 flex items-center gap-1.5 mt-0.5 tabular-nums">
                          <Clock
                            className="h-3.5 w-3.5 text-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{service.typicalDuration}</span>
                        </p>
                      </div>
                      <div className="pl-6 border-l border-slate-200">
                        <p className="text-xs text-slate-600">Starting Rate</p>
                        <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                          {service.startingPrice}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8 space-y-8">
                    <div
                      className={`grid grid-cols-1 ${
                        mediaConfig ? 'lg:grid-cols-12 gap-8 items-center' : ''
                      }`}
                    >
                      <div
                        className={
                          mediaConfig
                            ? 'lg:col-span-7 space-y-4'
                            : 'max-w-3xl space-y-4'
                        }
                      >
                        <p className="text-base font-semibold text-slate-900">
                          {service.tagline}
                        </p>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {mediaConfig && (
                        <div className="lg:col-span-5">
                          <PhotoFrame
                            src={mediaConfig.src}
                            alt={`${service.title} equipment and workmanship by ${clientConfig.companyName}`}
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            placeholderKind={mediaConfig.kind}
                            placeholderLabel={mediaConfig.label}
                            className="aspect-[4/3] w-full rounded-xl border border-slate-200"
                          />
                        </div>
                      )}
                    </div>

                    {/* Signs vs Included Two-Column Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 space-y-3.5">
                        <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                          <AlertCircle
                            className="h-4 w-4 text-[#EA580C] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Signs You Need This Service</span>
                        </h3>
                        <ul className="space-y-2.5 text-sm text-slate-700">
                          {service.signsYouNeedIt.map((sign) => (
                            <li key={sign} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{sign}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-sky-50/40 border border-sky-100 p-5 sm:p-6 space-y-3.5">
                        <h3 className="font-display text-base font-bold text-slate-950 flex items-center gap-2">
                          <ShieldCheck
                            className="h-4 w-4 text-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>What&apos;s Included With Every Visit</span>
                        </h3>
                        <ul className="space-y-2.5 text-sm text-slate-700">
                          {service.whatsIncluded.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="h-4 w-4 text-sky-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Direct Booking Footer */}
                    <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-slate-600">
                        Exact flat-rate price confirmed on site in{' '}
                        {clientConfig.city} before any work starts.
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/contact?service=${service.id}`}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
                        >
                          <span>Book {service.shortTitle}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                        <a
                          href={telHref}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 hover:border-slate-400 bg-white text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                        >
                          <Phone
                            className="h-4 w-4 text-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{clientConfig.phoneNumber}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealSection>
            );
          })}

          {/* Interactive Tank Sizing Calculator */}
          <RevealSection className="pt-4">
            <TankSizingCalculator />
          </RevealSection>
        </div>
      </section>
    </>
  );
}
