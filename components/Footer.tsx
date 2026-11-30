import React from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const telHref = formatTelHref(clientConfig.phoneNumber);
  const currentYear = new Date().getFullYear();

  const trustLineParts: string[] = [];
  if (clientConfig.licenseNumber) {
    trustLineParts.push(clientConfig.licenseNumber);
  }
  if (clientConfig.insuranceCoverage) {
    trustLineParts.push(clientConfig.insuranceCoverage);
  }

  const activeSocials = [
    { label: 'Google Business', href: clientConfig.socialLinks?.googleBusiness },
    { label: 'Facebook', href: clientConfig.socialLinks?.facebook },
    { label: 'Instagram', href: clientConfig.socialLinks?.instagram },
    { label: 'Yelp', href: clientConfig.socialLinks?.yelp },
    { label: 'Google Reviews', href: clientConfig.googleReviewsUrl },
  ].filter((item): item is { label: string; href: string } =>
    Boolean(item.href && item.href.trim())
  );

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pb-[calc(10rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Credentials */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Septic tank pumping, emergency backup repair, drain field service,
              and septic inspections serving{' '}
              {clientConfig.city} and {clientConfig.county}
              {clientConfig.yearsInBusiness
                ? ` for ${clientConfig.yearsInBusiness} years.`
                : '.'}
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-300">
              {trustLineParts.length > 0 && <div className="flex items-start gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{trustLineParts.join(' · ')}</span>
              </div>}
              <div className="flex items-start gap-2">
                <Clock
                  className="h-4 w-4 text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {clientConfig.emergencyHours} · Office: {clientConfig.officeHours}
                </span>
              </div>
              {clientConfig.complianceBadges &&
                clientConfig.complianceBadges.length > 0 && (
                  <p className="text-slate-300 pt-1">
                    {clientConfig.complianceBadges.join(' · ')}
                  </p>
                )}
            </div>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                {activeSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Core Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-300 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Areas Served
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {clientConfig.serviceAreas.map((area) => (
                <li key={area.name} className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dispatch & Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={telHref}
                className="flex items-center gap-2.5 text-white font-semibold hover:text-sky-300 transition-colors tabular-nums rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Phone className="h-4 w-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>{clientConfig.phoneNumber}</span>
              </a>
              <a
                href={`mailto:${clientConfig.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mail className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>{clientConfig.email}</span>
              </a>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                {clientConfig.streetAddress}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-[#EA580C]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {clientConfig.companyName}. All rights reserved.
            Serving {clientConfig.city} &amp; surrounding communities.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/services"
              className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Services
            </Link>
            <Link
              href="/about"
              className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Contact
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
