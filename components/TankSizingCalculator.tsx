'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { getTankSizingRecommendation } from '@/lib/septicLogic';

export function TankSizingCalculator() {
  const [bedrooms, setBedrooms] = useState<number>(3);
  const [occupants, setOccupants] = useState<number>(4);

  const rec = getTankSizingRecommendation(
    bedrooms,
    occupants,
    clientConfig.stateNote
  );

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>Interactive Maintenance Planner</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
            Not Sure What Size Tank You Have or When to Pump?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
            Residential septic sizing guidelines tie tank capacity to bedroom
            count, while pumping intervals depend on daily household water use.
            Adjust the sliders below for a general estimate.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label
                  htmlFor="calc-bedrooms"
                  className="font-medium text-slate-200"
                >
                  Home Bedrooms
                </label>
                <span className="font-mono font-bold text-sky-300 tabular-nums">
                  {bedrooms} {bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                </span>
              </div>
              <input
                id="calc-bedrooms"
                type="range"
                min={1}
                max={6}
                step={1}
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              />
              <div className="flex justify-between text-[11px] text-slate-300 font-mono mt-1">
                <span>1 BR</span>
                <span>3 BR</span>
                <span>6 BR</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <label
                  htmlFor="calc-occupants"
                  className="font-medium text-slate-200"
                >
                  People in Household
                </label>
                <span className="font-mono font-bold text-sky-300 tabular-nums">
                  {occupants} {occupants === 1 ? 'Person' : 'People'}
                </span>
              </div>
              <input
                id="calc-occupants"
                type="range"
                min={1}
                max={8}
                step={1}
                value={occupants}
                onChange={(e) => setOccupants(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              />
              <div className="flex justify-between text-[11px] text-slate-300 font-mono mt-1">
                <span>1</span>
                <span>4</span>
                <span>8+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-950/70 rounded-xl border border-slate-800 p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-300">Typical Tank Capacity</p>
              <p className="font-mono text-2xl font-bold text-white mt-1 tabular-nums">
                {rec.recommendedGallons}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-300">Recommended Schedule</p>
              <p className="font-display text-xl font-bold text-sky-400 mt-1">
                {rec.pumpIntervalYears}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed pt-3 border-t border-slate-800">
            {rec.note}
          </p>

          <Link
            href="/contact?service=septic-pumping"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-[#EA580C]"
          >
            <span>Book Pumping &amp; Filter Check</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
