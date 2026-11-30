import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref, parseLeadingMetric } from '@/lib/septicLogic';
import { COMPARISON_ROWS, SERVICES } from '@/lib/siteData';
import { QuickEstimateCard } from '@/components/QuickEstimateCard';
import { HeroQuoteTrigger } from '@/components/HeroQuoteTrigger';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { RevealSection } from '@/components/RevealSection';
import { ServiceIcon } from '@/components/ServiceIcon';
import { ReviewsSection } from '@/components/ReviewsSection';
import { ServiceAreaExplorer } from '@/components/ServiceAreaExplorer';
import { PhotoFrame } from '@/components/PhotoFrame';

interface StatTile {
  key: string;
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Request Instant Quote or Call',
    description: `Call ${clientConfig.phoneNumber} or submit our 30-second estimate form. We give you a clear flat-rate price range upfront—day or night.`,
  },
  {
    number: '02',
    title: 'Rapid On-Site Dispatch',
    description: `A uniformed local technician heads directly from our ${clientConfig.city} yard with live arrival updates and a fully stocked vacuum truck.`,
  },
  {
    number: '03',
    title: 'Clean, Guaranteed Fix',
    description:
      'We locate and pump or repair your system cleanly using turf-protection mats, verify baffle flow, and leave your yard spotless.',
  },
];

export default function HomePage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);
  const licenseNumber = clientConfig.licenseNumber?.trim();
  const googleRating = clientConfig.googleRating?.trim();
  const reviewCount = clientConfig.reviewCount?.trim();
  const hasAvgEta =
    typeof clientConfig.avgEmergencyEtaMinutes === 'number' &&
    clientConfig.avgEmergencyEtaMinutes > 0;
  const showHeroProofStrip = Boolean(googleRating) || hasAvgEta;

  const yearsMetric = parseLeadingMetric(clientConfig.yearsInBusiness);
  const tanksMetric = parseLeadingMetric(clientConfig.tanksPumped);

  const stats: StatTile[] = [];
  if (yearsMetric) {
    stats.push({
      key: 'years',
      target: yearsMetric.numeric,
      suffix: yearsMetric.suffix,
      label: `Years Serving ${clientConfig.city}`,
      sublabel: clientConfig.foundedYear?.trim()
        ? `Serving local homes since ${clientConfig.foundedYear.trim()}`
        : `Trusted across ${clientConfig.county}`,
    });
  }
  if (tanksMetric) {
    stats.push({
      key: 'tanks',
      target: tanksMetric.numeric,
      suffix: tanksMetric.suffix,
      label: 'Tanks Pumped & Serviced',
      sublabel: 'Residential & commercial systems',
    });
  }
  if (hasAvgEta && clientConfig.avgEmergencyEtaMinutes) {
    stats.push({
      key: 'eta',
      target: clientConfig.avgEmergencyEtaMinutes,
      suffix: '-Min',
      label: 'Emergency Response',
      sublabel: 'Same-day & 24/7 live dispatch',
    });
  }
  stats.push({
    key: 'flat-rate',
    target: 100,
    suffix: '%',
    label: 'Upfront Flat-Rate Pricing',
    sublabel: 'Satisfaction & clean yard guarantee',
  });

  const statsGridClass =
    stats.length === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : stats.length === 3
        ? 'grid-cols-1 sm:grid-cols-3'
        : stats.length === 2
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1';

  const galleryItems = clientConfig.photos.gallery ?? [];
  const hasReviews = (clientConfig.reviews ?? []).length > 0;

  return (
    <>
      {/* 1. HERO SECTION (High-Impact Split Layout) */}
      <section className="relative bg-white border-b border-slate-200/80 overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(2,132,199,0.07),transparent_55%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              {/* Quiet Unboxed Trust Line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-800">
                <ShieldCheck
                  className="h-4 w-4 text-sky-600 shrink-0"
                  aria-hidden="true"
                />
                <span>Licensed &amp; Insured in {clientConfig.state}</span>
                {licenseNumber && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-xs text-slate-600">
                      {licenseNumber}
                    </span>
                  </>
                )}
              </div>

              {/* Bold Confident Display Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-slate-950 leading-[1.08] text-balance max-w-2xl">
                Fast, Honest Septic Tank Pumping &amp; Emergency Repair in{' '}
                <span className="text-sky-700">{clientConfig.city}</span>
              </h1>

              {/* Concrete Value Proposition */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Same-day vacuum pumping, 24/7 sewage backup response, and
                permitted drain field repair across {clientConfig.county}.
                Upfront flat-rate pricing before we pull a single hose—backed by
                our Clean Yard Guarantee.
              </p>

              {/* Dual High-Conversion CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.99] text-white text-sm sm:text-base font-semibold shadow-sm transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call Now for 24/7 Dispatch</span>
                </a>
                <HeroQuoteTrigger
                  label="Get Instant Quote"
                  presetTopic={{
                    label: 'Get Ballpark Price',
                    serviceId: 'septic-pumping',
                  }}
                />
              </div>

              {/* Rating & Emergency ETA Strip (only shown if populated in config) */}
              {showHeroProofStrip && (
                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                  {googleRating && (
                    <div className="flex items-center gap-2">
                      <div
                        className="inline-flex items-center gap-0.5"
                        aria-label={`${googleRating} out of 5 stars on Google`}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="font-mono font-bold text-slate-950 tabular-nums">
                        {googleRating}
                      </span>
                      <span className="text-slate-600">
                        {reviewCount
                          ? `(${reviewCount} Google reviews)`
                          : 'Google rating'}
                      </span>
                    </div>
                  )}

                  {googleRating && hasAvgEta && (
                    <span
                      className="hidden sm:inline text-slate-300"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}

                  {hasAvgEta && (
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                      <Clock
                        className="h-4 w-4 text-sky-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Avg. {clientConfig.avgEmergencyEtaMinutes}-Min Emergency
                        ETA
                      </span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Hero Right Column: Fleet Visual + Quick-Estimate Card */}
            <div className="lg:col-span-5">
              <QuickEstimateCard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & STATS BAR (Full-Width Architectural Strip) */}
      <section
        aria-label="Company Performance Metrics"
        className="bg-slate-900 text-white border-b border-slate-800"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-10">
          <div
            className={`grid ${statsGridClass} gap-8 lg:divide-x lg:divide-slate-800`}
          >
            {stats.map((stat, idx) => (
              <div
                key={stat.key}
                className={
                  idx === 0
                    ? 'lg:pr-6'
                    : idx === stats.length - 1
                      ? 'lg:pl-6'
                      : 'lg:px-6'
                }
              >
                <p className="font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-semibold text-sky-300 mt-1">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID (6 Cards) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sky-700">
                Complete Residential &amp; Commercial Wastewater Care
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
                Every Septic &amp; Drain Service Under One Roof
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              <span>View full service breakdown &amp; pricing</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <RevealSection key={service.id} delay={idx * 0.05}>
                <article className="group h-full bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg transition-all duration-200">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`h-11 w-11 rounded-xl flex items-center justify-center transition-colors ${
                          service.id === 'emergency-backup'
                            ? 'bg-orange-50 text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white'
                            : 'bg-sky-50 text-sky-700 group-hover:bg-slate-900 group-hover:text-sky-400'
                        }`}
                      >
                        <ServiceIcon id={service.id} className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                        {service.number} · From {service.startingPrice}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-950">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-sm">
                    <Link
                      href={`/services#${service.id}`}
                      className="font-semibold text-slate-900 group-hover:text-sky-700 inline-flex items-center gap-1.5 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                    >
                      <span>Service details</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="text-xs font-semibold text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
                    >
                      Book now
                    </Link>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY HOMEOWNERS TRUST US (Comparison Table + Clean Yard Showcase) */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-sky-700">
                Why Homeowners Trust {clientConfig.companyName}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
                Straight Answers, Clean Lawns, and Zero Surprise Invoices
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Most septic contractors quote a low teaser rate on the phone,
                then tack on digging fees, hose charges, and weekend surcharges
                once your tank is open. We operate differently.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Comparison Table */}
            <RevealSection className="lg:col-span-8">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden h-full">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50">
                        <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-[26%]">
                          Standard
                        </th>
                        <th className="py-4 px-5 text-sm font-display font-bold text-white bg-slate-900 w-[39%]">
                          {clientConfig.companyName}
                        </th>
                        <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-[35%]">
                          Typical Contractors
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.feature}>
                          <td className="py-4 px-5 font-semibold text-slate-900 align-top">
                            {row.feature}
                          </td>
                          <td className="py-4 px-5 bg-sky-50/40 text-slate-900 align-top">
                            <div className="flex items-start gap-2.5">
                              <Check
                                className="h-4 w-4 text-sky-700 shrink-0 mt-0.5 stroke-[2.5]"
                                aria-hidden="true"
                              />
                              <span className="font-medium leading-snug">
                                {row.us}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-5 text-slate-600 align-top">
                            <div className="flex items-start gap-2.5">
                              <X
                                className="h-4 w-4 text-slate-500 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span className="leading-snug">{row.typical}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </RevealSection>

            {/* Clean Yard Guarantee Proof Card */}
            <RevealSection delay={0.08} className="lg:col-span-4">
              <div className="bg-slate-950 text-white rounded-2xl overflow-hidden border border-slate-800 flex flex-col h-full">
                <PhotoFrame
                  src={clientConfig.photos.clean}
                  alt={`Restored residential lawn with flush septic riser after service by ${clientConfig.companyName}`}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  placeholderKind="yard"
                  placeholderLabel="Clean-Yard Restoration Photo"
                  className="h-56 lg:h-64 w-full shrink-0"
                />
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold text-sky-400">
                      Written Workmanship Promise
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      Our Clean Yard Guarantee
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      We use electronic locators so we never poke blind holes
                      across your lawn, place heavy turf mats under hoses, and
                      leave your grass and driveway spotless before we pull out.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span>Get Your Upfront Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 5. 3-STEP SIMPLE PROCESS */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-sky-700">How It Works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
              From First Call to Flowing Drains in 3 Simple Steps
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <RevealSection key={item.number} delay={idx * 0.08}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-7 space-y-4">
                  <span className="font-mono text-2xl font-bold text-sky-700 tabular-nums block">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RECENT WORK & FLEET GALLERY (config.photos.gallery) */}
      {galleryItems.length > 0 && (
        <section className="py-16 sm:py-24 bg-white border-t border-slate-200/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-sky-700">
                  Equipment &amp; Field Standards
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
                  Recent Work &amp; Fleet Gallery
                </h2>
              </div>
              {clientConfig.demoMode && (
                <p className="text-xs text-slate-600 md:text-right max-w-sm">
                  Sample gallery. Will be replaced with your actual crew and
                  truck photos.
                </p>
              )}
            </RevealSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item, idx) => (
                <RevealSection key={`${item.title}-${idx}`} delay={idx * 0.04}>
                  <figure className="h-full bg-[#F8FAFC] rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                    <PhotoFrame
                      src={item.src}
                      alt={`${item.title} — ${clientConfig.companyName} in ${clientConfig.city}`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      placeholderKind="gallery"
                      placeholderLabel={item.title}
                      className="aspect-[16/10] w-full shrink-0"
                    />
                    <figcaption className="p-5 space-y-1.5 flex-1">
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. CUSTOMER REVIEWS SHOWCASE */}
      {hasReviews && (
        <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-sky-700">
                Customer Reviews
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
                Trusted Across {clientConfig.county} Neighborhoods
              </h2>
            </RevealSection>

            <ReviewsSection />
          </div>
        </section>
      )}

      {/* 8. SERVICE AREA COVERAGE SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-sky-700">
              Local Crews, Faster Arrivals
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2 text-balance">
              Serving {clientConfig.city} &amp; Surrounding Communities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Select your community below to inspect local dispatch coverage,
              estimated emergency arrival time, and covered ZIP codes.
            </p>
          </RevealSection>

          <ServiceAreaExplorer />
        </div>
      </section>

      {/* 9. FINAL CONVERSION BAND */}
      <section className="bg-slate-900 text-white border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-sky-400 flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                24/7 Emergency Dispatch Standing By in {clientConfig.city}
              </span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Dealing With a Backup or Overdue for a Pump-Out?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Speak directly with a local {clientConfig.city} dispatcher—never
              an out-of-state call center—or book online in under 45 seconds.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0 w-full lg:w-auto">
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {clientConfig.phoneNumber}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-slate-950 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <span>Request Free Quote</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
