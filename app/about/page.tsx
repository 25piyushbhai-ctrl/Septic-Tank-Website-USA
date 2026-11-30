import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Gauge,
  Leaf,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { RevealSection } from '@/components/RevealSection';
import leadTechImg from '@/src/assets/images/about_lead_technician_1795977118354.jpg';
import fleetImg from '@/src/assets/images/hero_septic_fleet_1795977116717.jpg';

export const metadata: Metadata = {
  title: `About Us | ${clientConfig.companyName}`,
  description: `Meet the family-owned, Florida-licensed septic & wastewater specialists serving ${clientConfig.city} and ${clientConfig.county} for ${clientConfig.yearsInBusiness} years.`,
};

const COMPLIANCE_CREDENTIALS = [
  {
    icon: ShieldCheck,
    title: `${clientConfig.state} Septic Contractor Registration`,
    detail: `${clientConfig.licenseNumber} — active, verified, and in full standing for residential pumping, repairs, and drain field installations.`,
  },
  {
    icon: Leaf,
    title: 'EPA & FDEP Environmental Disposal',
    detail:
      'Every gallon evacuated from your tank is transported to licensed municipal treatment facilities with traceable chain-of-custody manifests—protecting Florida springs and groundwater.',
  },
  {
    icon: FileCheck2,
    title: 'Full Liability & Workers’ Comp Coverage',
    detail: `${clientConfig.insuranceCoverage}. Certificates of insurance provided on request for HOAs, realtors, and commercial property managers.`,
  },
  {
    icon: Award,
    title: 'Background-Checked Uniformed Crew',
    detail:
      'Zero unvetted subcontractors. Every technician is a salaried W-2 local specialist trained in clean-yard protocols and transparent flat-rate diagnostics.',
  },
];

const FLEET_HIGHLIGHTS = [
  {
    metric: '4,200 Gal',
    title: 'High-Capacity Vacuum Tankers',
    desc: 'Heavy-duty commercial vacuum pumps capable of servicing residential 750–1,500 gallon tanks and multi-compartment commercial interceptors with up to 250 ft of extended reach hose.',
  },
  {
    metric: '4,000 PSI',
    title: 'Hydro-Jetting & Root Cutting',
    desc: 'High-pressure water jetting clears calcified grease, scale, and stubborn oak roots from lateral sewer lines without harsh chemicals that harm beneficial septic bacteria.',
  },
  {
    metric: '1080p HD',
    title: 'Fiber-Optic Sewer Cameras & 512Hz Locators',
    desc: 'Self-leveling waterproof push cameras and electronic underground sondes locate buried tank lids and pipe fractures to the inch—eliminating destructive trial-and-error digging.',
  },
];

const CORE_VALUES = [
  {
    number: '01',
    title: 'Diagnose Honestly First',
    desc: 'We will never sell you a $12,000 drain field replacement when a $450 distribution box leveling or root clear solves the problem.',
  },
  {
    number: '02',
    title: 'Respect Every Yard & Driveway',
    desc: 'We treat your landscaping like our own—using protective ground mats, careful hand-excavation, and clean turf restoration.',
  },
  {
    number: '03',
    title: 'Answer the Phone 24/7 Locally',
    desc: `When sewage backs up at 11:00 PM on a Sunday, you speak with a real ${clientConfig.city} dispatcher who can roll a truck immediately.`,
  },
  {
    number: '04',
    title: 'Upfront Written Flat Rates',
    desc: 'Every homeowner approves the exact total price before we begin. No surprise shovel fees, hose fees, or vague hourly billing.',
  },
];

export default function AboutPage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <>
      {/* Hero Story Split */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-sky-700">
                Family-Owned in {clientConfig.city} Since {clientConfig.foundedYear}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.08] text-balance">
                Built on Local Reputation, Clean Equipment, and Straight Talk
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {clientConfig.companyName} started in {clientConfig.foundedYear}{' '}
                when founder {clientConfig.founderName} saw too many{' '}
                {clientConfig.county} homeowners left waiting days for
                unreliable septic pumpers—or pressured into expensive drain
                field replacements they did not need.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {clientConfig.yearsInBusiness} years and{' '}
                {clientConfig.tanksPumped} serviced systems later, our mission
                has not changed: arrive fast in spotless commercial trucks,
                diagnose the real issue with HD camera precision, quote an
                honest flat rate, and leave every lawn looking like we were
                never there.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-200">
                <div>
                  <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                    {clientConfig.yearsInBusiness}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Years Local
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                    {clientConfig.googleRating}★
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {clientConfig.reviewCount} Reviews
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                    24/7
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Live Dispatch
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                <Image
                  src={leadTechImg}
                  alt={`${clientConfig.founderName}, founder and master wastewater technician at ${clientConfig.companyName}`}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 text-white flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold">
                      {clientConfig.founderName}
                    </p>
                    <p className="text-xs text-slate-200">
                      Founder &amp; Master Septic Contractor · {clientConfig.city}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-sky-300 shrink-0">
                    Est. {clientConfig.foundedYear}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Licensing & Environmental Compliance */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-sky-700">
              Verified Credentials &amp; Groundwater Protection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
              State Licensing &amp; Environmental Compliance
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE_CREDENTIALS.map((cred, idx) => {
              const Icon = cred.icon;
              return (
                <RevealSection key={cred.title} delay={idx * 0.05}>
                  <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {cred.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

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
                Clean, modern trucks mean faster suction, fewer driveway
                issues, zero oil drips on pavers, and first-visit resolution on
                emergency calls across {clientConfig.county}.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>GPS-dispatched trucks staged across {clientConfig.city}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Sanitized daily with odor-control filtration systems</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Stocked with pumps, floats, risers, and effluent filters</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-800">
                <Image
                  src={fleetImg}
                  alt={`${clientConfig.companyName} modern vacuum service fleet`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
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
                  <p className="text-sm text-slate-400 leading-relaxed">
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {clientConfig.phoneNumber}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap"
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
