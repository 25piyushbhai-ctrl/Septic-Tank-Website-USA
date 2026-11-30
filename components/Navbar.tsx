'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <>
      {/* Slim Demo Preview Ribbon (only visible when demoMode is enabled) */}
      {clientConfig.demoMode && (
        <div className="bg-sky-950 text-sky-100 border-b border-sky-800/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 text-center text-xs font-medium">
            Demo preview prepared for {clientConfig.companyName}
          </div>
        </div>
      )}

      {/* Top Live Dispatch Announcement Bar (scrolls away cleanly on mobile) */}
      <div className="bg-slate-950 text-slate-100 border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
            </span>
            <span className="font-medium text-slate-100 truncate">
              {clientConfig.emergencyHours} · {clientConfig.city}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-300 shrink-0 whitespace-nowrap">
            {clientConfig.licenseNumber && (
              <>
                <span>{clientConfig.licenseNumber}</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
              </>
            )}
            <a
              href={telHref}
              className="font-mono font-medium text-white hover:text-sky-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Emergency Line: {clientConfig.phoneNumber}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Glassmorphism Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            href="/"
            className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 rounded-lg"
            aria-label={`${clientConfig.companyName} Home`}
          >
            <BrandLogo />
          </Link>

          {/* Zone 2: Clean single-line page navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 rounded ${
                    isActive
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-sky-600"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Clickable Phone CTA + Contact Us */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={telHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 tabular-nums rounded-md px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
              <span>{clientConfig.phoneNumber}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] rounded-lg shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-lg"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-3 rounded-lg text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        isActive
                          ? 'bg-slate-100 text-slate-950 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
                <a
                  href={telHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Call {clientConfig.phoneNumber}</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
