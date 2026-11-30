import React from 'react';
import Link from 'next/link';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const telHref = formatTelHref(clientConfig.phoneNumber);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Credentials */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Trusted regional septic tank pumping, 24/7 emergency backup
              response, drain field engineering, and real estate inspections
              serving {clientConfig.city} and {clientConfig.county} for{' '}
              {clientConfig.yearsInBusiness} years.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-sky-400 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {clientConfig.licenseNumber} · {clientConfig.insuranceCoverage}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 text-sky-400 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {clientConfig.emergencyHours} · Office: {clientConfig.officeHours}
                </span>
              </div>
            </div>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Areas Served
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {clientConfig.serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 text-sky-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dispatch & Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              24/7 Dispatch Desk
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={telHref}
                className="flex items-center gap-2.5 text-white font-semibold hover:text-sky-300 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>{clientConfig.phoneNumber}</span>
              </a>
              <a
                href={`mailto:${clientConfig.email}`}
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors break-all"
              >
                <Mail className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>{clientConfig.email}</span>
              </a>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                {clientConfig.streetAddress}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors whitespace-nowrap"
                >
                  Request Instant Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {clientConfig.companyName}. All rights reserved.
            Serving {clientConfig.city} & surrounding communities.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/services" className="hover:text-slate-300 transition-colors">
              Services
            </Link>
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Emergency Dispatch
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
