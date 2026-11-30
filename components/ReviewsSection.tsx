'use client';

import React, { useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';

export function ReviewsSection() {
  const reviews = clientConfig.reviews;
  const [selectedArea, setSelectedArea] = useState<string>('All');

  if ((!reviews || reviews.length === 0) && !clientConfig.googleReviewsUrl?.trim()) {
    return null;
  }

  const areaSet = Array.from(new Set(reviews.map((r) => r.area)));
  const filterOptions = ['All', ...areaSet];

  const visibleReviews =
    selectedArea === 'All'
      ? reviews
      : reviews.filter((r) => r.area === selectedArea);

  const showRatingSummary = Boolean(clientConfig.googleRating?.trim());

  return (
    <div className="space-y-8">
      {/* Interactive Area Filter Bar & Optional Rating Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {filterOptions.length > 2 && (
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
            role="tablist"
            aria-label="Filter customer reviews by area"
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
                  className={`px-3.5 py-2 min-h-[44px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? 'bg-white text-slate-950 shadow-2xs'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700">
          {showRatingSummary && (
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-0.5 text-amber-500"
                aria-hidden="true"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </span>
              <span className="font-mono font-bold text-slate-950 tabular-nums">
                {clientConfig.googleRating}
              </span>
              {clientConfig.reviewCount && (
                <>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{clientConfig.reviewCount} Google reviews</span>
                </>
              )}
            </div>
          )}

          {clientConfig.googleReviewsUrl && (
            <a
              href={clientConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <span>Read our Google reviews</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Demo Disclaimer */}
      {clientConfig.demoMode && reviews.length > 0 && (
        <p className="text-xs font-medium text-slate-600">
          Sample reviews. Will be replaced with your real Google reviews.
        </p>
      )}

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleReviews.map((review, index) => (
          <article
            key={`${review.author}-${index}`}
            className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5 hover:border-slate-300 hover:shadow-md transition-all duration-150"
          >
            <div className="space-y-3.5">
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

              <p className="text-sm text-slate-700 leading-relaxed">
                “{review.quote}”
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <p className="font-display text-sm font-bold text-slate-900">
                {review.author}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {review.area} · {review.service}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
