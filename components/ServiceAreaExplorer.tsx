'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';

export function ServiceAreaExplorer() {
  const areas = clientConfig.serviceAreas;
  const [selectedName, setSelectedName] = useState<string>(
    areas[0]?.name ?? clientConfig.city
  );

  if (!areas || areas.length === 0) {
    return null;
  }

  const selected = areas.find((a) => a.name === selectedName) ?? areas[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Area Selector */}
      <div
        className="lg:col-span-5 space-y-2.5"
        role="group"
        aria-label="Service Areas"
      >
        {areas.map((area) => {
          const isActive = area.name === selected.name;
          return (
            <button
              key={area.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedName(area.name)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <MapPin
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-sky-400' : 'text-sky-600'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-display font-semibold text-base truncate">
                  {area.name}
                </span>
              </span>
              {area.etaMinutes != null && area.etaMinutes > 0 && <span
                className={`font-mono text-xs shrink-0 tabular-nums ${
                  isActive ? 'text-sky-300' : 'text-slate-600'
                }`}
              >
                ~{area.etaMinutes} min ETA
              </span>}
            </button>
          );
        })}
      </div>

      {/* Selected Area Detail Panel */}
      <div
        role="region"
        aria-label={`${selected.name} dispatch coverage details`}
        className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-sky-700">
              Active Regional Coverage · {clientConfig.county}
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
              {selected.name} Septic Dispatch
            </h3>
          </div>
          {selected.etaMinutes != null && selected.etaMinutes > 0 && <div className="text-left sm:text-right">
            <p className="text-xs text-slate-600">Average Emergency ETA</p>
            <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {selected.etaMinutes} min
            </p>
          </div>}
        </div>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {selected.insight}
        </p>

        <div
          className={`grid grid-cols-1 ${
            selected.station ? 'sm:grid-cols-2' : ''
          } gap-4 pt-1`}
        >
          {selected.station && (
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <Navigation className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>Assigned Crew Station</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {selected.station}
              </p>
            </div>
          )}
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>Primary ZIP Codes</span>
            </div>
            <p className="mt-1.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {selected.zipCodes}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/contact?area=${encodeURIComponent(selected.name)}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
          >
            <span>Schedule Service in {selected.name}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={formatTelHref(clientConfig.phoneNumber)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-slate-400 bg-white text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600"
          >
            <Phone className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
            <span>{clientConfig.phoneNumber}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
