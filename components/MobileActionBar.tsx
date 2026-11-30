'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Zap } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';

export function MobileActionBar() {
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <div
      aria-label="Mobile Quick Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={telHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        >
          <Phone className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
          <span>Call 24/7</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
        >
          <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
}
