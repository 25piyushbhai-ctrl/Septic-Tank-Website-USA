'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { getLocalReviews } from '@/lib/siteData';

export function ReviewsSection() {
  const reviews = getLocalReviews();
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const filterOptions = ['All', ...clientConfig.serviceAreas];

  const visibleReviews =
    selectedArea === 'All'
      ? reviews
      : reviews.filter((r) => r.neighborhood === selectedArea);

  return (
    <div className="space-y-8">
      {/* Interactive Neighborhood Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          role="tablist"
          aria-label="Filter homeowner reviews by area"
        >
          {filterOptions.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedArea(area)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-slate-950 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-0.5 text-amber-500" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </span>
          <span className="font-mono font-bold text-slate-900 tabular-nums">
            {clientConfig.googleRating}
          </span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span>
            {clientConfig.reviewCount} verified local Google reviews
          </span>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5 hover:border-slate-300 hover:shadow-md transition-all duration-150"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div
                  className="inline-flex items-center gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-500">{review.date}</span>
              </div>

              <p className="text-xs font-semibold text-sky-700">
                {review.outcome}
              </p>

              <p className="text-sm text-slate-700 leading-relaxed">
                “{review.quote}”
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <p className="font-display text-sm font-bold text-slate-900">
                {review.author}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {review.neighborhood} · {review.service}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
