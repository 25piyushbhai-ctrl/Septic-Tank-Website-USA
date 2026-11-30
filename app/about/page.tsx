import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Gauge,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { RevealSection } from '@/components/RevealSection';
import { PhotoFrame } from '@/components/PhotoFrame';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${clientConfig.companyName} — licensed & insured septic pumping, diagnostics, and wastewater service serving ${clientConfig.city} and ${clientConfig.county}.`,
};

const FLEET_HIGHLIGHTS = [
  {
    metric: 'High-Capacity',
    title: 'Commercial Vacuum Tankers',
    desc: 'Heavy-duty commercial vacuum pumps built to service residential septic tanks and multi-compartment commercial interceptors with extended-reach hose capacity.',
  },
  {
    metric: '4,000 PSI',
    title: 'Hydro-Jetting & Root Clearing',
    desc: 'High-pressure water jetting clears calcified grease, scale, and stubborn tree roots from lateral sewer lines without harsh chemicals that harm beneficial septic bacteria.',
  },
  {
    metric: '1080p HD',
    title: 'Fiber-Optic Sewer Cameras & Locators',
    desc: 'Self-leveling waterproof push cameras and electronic underground sondes locate buried tank lids and pipe fractures accurately—eliminating destructive trial-and-error digging.',
  },
];

const CORE_VALUES = [
  {
    number: '01',
    title: 'Diagnose Honestly First',
    desc: 'We inspect thoroughly before recommending major repairs—never pushing a full drain field replacement when a targeted distribution box repair or line clear solves the problem.',
  },
  {
    number: '02',
    title: 'Respect Every Yard & Driveway',
    desc: 'We treat your landscaping like our own—using protective ground mats, careful hand-excavation, and clean turf restoration.',
  },
  {
    number: '03',
    title: 'Answer the Phone 24/7 Locally',
    desc: `When sewage backs up after hours or on a weekend, you speak with a local ${clientConfig.city} dispatcher who can coordinate help right away.`,
  },
  {
    number: '04',
    title: 'Upfront Written Flat Rates',
    desc: 'Every homeowner approves the exact total price before we begin. No surprise shovel fees, hose fees, or vague hourly billing.',
  },
];

export default function AboutPage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);
  const yearsInBusiness = clientConfig.yearsInBusiness?.trim();
  const foundedYear = clientConfig.foundedYear?.trim();
  const founderName = clientConfig.founderName?.trim();
  const tanksPumped = clientConfig.tanksPumped?.trim();
  const googleRating = clientConfig.googleRating?.trim();
  const reviewCount = clientConfig.reviewCount?.trim();
  const licenseNumber = clientConfig.licenseNumber?.trim();
  const insuranceCoverage = clientConfig.insuranceCoverage?.trim();
  const complianceBadges = (clientConfig.complianceBadges ?? [])
    .map((b) => b.trim())
    .filter(Boolean);

  const showCredentialsBlock = Boolean(
    licenseNumber || insuranceCoverage || complianceBadges.length > 0
  );

  // Build hero metric strip strictly from populated config values
  const heroMetrics: Array<{ value: string; label: string }> = [];
  if (yearsInBusiness) {
    heroMetrics.push({ value: yearsInBusiness, label: 'Years Local' });
  }
  if (googleRating) {
    heroMetrics.push({
      value: `${googleRating}★`,
      label: reviewCount ? `${reviewCount} Reviews` : 'Google Rating',
    });
  }
  heroMetrics.push({ value: '24/7', label: 'Live Dispatch' });

  const heroMetricsCols =
    heroMetrics.length === 3
      ? 'grid-cols-3'
      : heroMetrics.length === 2
        ? 'grid-cols-2'
        : 'grid-cols-1';

  const kickerText = foundedYear
    ? `Locally Operated in ${clientConfig.city} Since ${foundedYear}`
    : `Locally Operated Septic & Wastewater Specialists in ${clientConfig.city}`;

  const firstParagraph = founderName
    ? `${clientConfig.companyName} was built${foundedYear ? ` in ${foundedYear}` : ''} by ${founderName} after seeing too many ${clientConfig.county} homeowners left waiting days for unreliable pumpers—or pressured into costly drain field replacements they did not need.`
    : `${clientConfig.companyName} serves ${clientConfig.county} homeowners and commercial properties with dependable scheduling, clean commercial equipment, and honest diagnostics—without pushy upsells or surprise fees.`;

  const secondParagraphPrefix =
    yearsInBusiness && tanksPumped
      ? `${yearsInBusiness} years and ${tanksPumped} serviced systems later, our mission`
      : yearsInBusiness
        ? `${yearsInBusiness} years later, our mission`
        : tanksPumped
          ? `After servicing ${tanksPumped} local systems, our mission`
          : 'Every single day, our mission';

  const showPortraitOverlay = Boolean(founderName || foundedYear);

  return (
    <>
      {/* Hero Story Split */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-sky-700">{kickerText}</p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08] text-balance">
                Built on Local Reputation, Clean Equipment, and Straight Talk
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {firstParagraph}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {secondParagraphPrefix} has not changed: arrive fast in
                well-maintained vacuum trucks, diagnose the real issue with HD
                camera precision, quote an honest flat rate, and leave every
                lawn looking neat and respected.
              </p>

              <div
                className={`grid ${heroMetricsCols} gap-4 pt-3 border-t border-slate-200`}
              >
                {heroMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900">
                <PhotoFrame
                  src={clientConfig.photos.about}
                  alt={
                    founderName
                      ? `${founderName} and local service crew at ${clientConfig.companyName}`
                      : `${clientConfig.companyName} local septic service crew in ${clientConfig.city}`
                  }
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  placeholderKind="team"
                  placeholderLabel={
                    clientConfig.demoMode
                      ? 'Team & Crew Photo Slot (Add Your Local Team Photo)'
                      : `${clientConfig.companyName} Team`
                  }
                  className="h-full w-full"
                  imageClassName="object-cover object-top"
                />
                {showPortraitOverlay && (
                  <>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-5 right-5 text-white flex items-end justify-between gap-4">
                      <div>
                        {founderName && (
                          <p className="font-display text-lg font-bold">
                            {founderName}
                          </p>
                        )}
                        <p className="text-xs text-slate-200">
                          {clientConfig.companyName} · {clientConfig.city}
                        </p>
                      </div>
                      {foundedYear && (
                        <span className="font-mono text-xs text-sky-300 shrink-0">
                          Est. {foundedYear}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licensing & Insurance Credentials (ONLY shown when real values exist in config) */}
      {showCredentialsBlock && (
        <section className="py-16 sm:py-24 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-sky-700">
                Licensed &amp; Insured in {clientConfig.state}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
                Licensing, Insurance &amp; Compliance Credentials
              </h2>
            </RevealSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {licenseNumber && (
                <RevealSection>
                  <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        Licensed &amp; Insured in {clientConfig.state}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Active registration:{' '}
                        <span className="font-mono font-semibold text-slate-900">
                          {licenseNumber}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </RevealSection>
              )}

              {insuranceCoverage && (
                <RevealSection delay={0.05}>
                  <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        Insurance Coverage
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {insuranceCoverage}. Certificates of insurance available
                        upon request for homeowners, HOAs, and property
                        managers.
                      </p>
                    </div>
                  </div>
                </RevealSection>
              )}

              {complianceBadges.map((badge, idx) => (
                <RevealSection key={badge} delay={(idx + 2) * 0.05}>
                  <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {badge}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Maintained in active standing for residential and
                        commercial service in {clientConfig.state}.
                      </p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fleet & Commercial Equipment Highlights */}
      <section className="py-16 sm:py-24 bg-slate-950 text-white border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm font-semibold text-sky-400 flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Modern Regional Fleet</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Commercial-Grade Equipment Maintained Like New
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Clean, modern trucks mean faster suction, fewer driveway issues,
                and first-visit resolution on emergency calls across{' '}
                {clientConfig.county}.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    GPS-dispatched trucks staged across {clientConfig.city}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Sanitized daily with odor-control filtration systems
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Stocked with pumps, floats, risers, and effluent filters
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <PhotoFrame
                src={clientConfig.photos.hero}
                alt={`${clientConfig.companyName} modern vacuum service fleet`}
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholderKind="fleet"
                placeholderLabel="Vacuum Service Fleet Photo"
                className="aspect-[16/10] w-full rounded-2xl border border-slate-800"
              />
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FLEET_HIGHLIGHTS.map((item, idx) => (
              <RevealSection key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                  <div className="inline-flex items-center gap-2 text-sky-400 font-mono text-lg font-bold tabular-nums">
                    <Gauge className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.metric}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sky-700">
                How We Operate Every Day
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
                Our Four Non-Negotiable Standards
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {clientConfig.phoneNumber}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <span>Request Estimate</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <RevealSection key={value.number} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-3">
                  <span className="font-mono text-sm font-bold text-sky-700">
                    {value.number}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {value.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
