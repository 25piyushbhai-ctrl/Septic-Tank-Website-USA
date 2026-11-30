'use client';

import React, { useState } from 'react';
import { MapPin, Truck } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';

export function ServiceAreaMap() {
  const areas = clientConfig.serviceAreas;
  const [activeArea, setActiveArea] = useState(areas[0]);

  if (!areas || areas.length === 0 || !activeArea) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            {clientConfig.county} Service Territory Map
          </h3>
          <p className="text-xs text-slate-600">
            Select a pin to view local service coverage
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums shrink-0">
          {areas.length} Areas
        </span>
      </div>

      {/* Stylized Interactive Regional Map Canvas */}
      <div className="relative h-72 w-full bg-slate-950 overflow-hidden select-none">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="map-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="rgba(148, 163, 184, 0.12)"
                strokeWidth="0.3"
              />
            </pattern>
            <radialGradient id="coverage-glow" cx="52%" cy="50%" r="48%">
              <stop offset="0%" stopColor="rgba(2, 132, 199, 0.28)" />
              <stop offset="70%" stopColor="rgba(2, 132, 199, 0.08)" />
              <stop offset="100%" stopColor="rgba(2, 132, 199, 0)" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#map-grid)" />
          <circle cx="52" cy="52" r="44" fill="url(#coverage-glow)" />
          <circle
            cx="52"
            cy="52"
            r="38"
            fill="none"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeDasharray="1.8 1.8"
            strokeWidth="0.45"
          />
          <path
            d="M 38 0 Q 48 42 56 100"
            fill="none"
            stroke="rgba(148, 163, 184, 0.28)"
            strokeWidth="0.8"
          />
          <path
            d="M 0 54 Q 44 46 100 34"
            fill="none"
            stroke="rgba(148, 163, 184, 0.24)"
            strokeWidth="0.7"
          />
          <path
            d="M 52 44 L 66 84"
            fill="none"
            stroke="rgba(56, 189, 248, 0.3)"
            strokeWidth="0.6"
          />
        </svg>

        {/* Interactive Pins */}
        {areas.map((area) => {
          const isSelected = activeArea.name === area.name;
          return (
            <button
              key={area.name}
              type="button"
              onClick={() => setActiveArea(area)}
              style={{ left: `${area.mapX}%`, top: `${area.mapY}%` }}
              aria-label={`Inspect ${area.name} dispatch coverage`}
              aria-pressed={isSelected}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1.5 min-h-[44px] rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isSelected
                  ? 'bg-[#EA580C] text-white shadow-lg scale-105 z-20'
                  : 'bg-slate-900/90 text-slate-100 border border-slate-700 hover:border-sky-400 z-10'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{area.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Pin Summary Footer */}
      <div className="px-6 py-4 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Truck className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
          <span>
            <strong className="text-slate-900">{activeArea.name}</strong>
            {activeArea.station ? ` · ${activeArea.station}` : ''}
          </span>
        </div>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          {activeArea.etaMinutes != null && activeArea.etaMinutes > 0 && `Avg ETA: ${activeArea.etaMinutes} min · `}ZIP{' '}
          {activeArea.zipCodes.split(',')[0].trim()}
        </span>
      </div>
    </div>
  );
}
