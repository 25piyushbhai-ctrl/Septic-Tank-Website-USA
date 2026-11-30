import React from 'react';
import { Droplets } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 min-w-0 max-w-full">
      <span
        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
          inverted
            ? 'bg-sky-500 text-slate-950'
            : 'bg-slate-900 text-sky-400'
        }`}
        aria-hidden="true"
      >
        <Droplets className="h-4 w-4 stroke-[2.25]" />
      </span>
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight truncate ${
          inverted ? 'text-white' : 'text-slate-900'
        }`}
      >
        {clientConfig.companyName}
      </span>
    </span>
  );
}
