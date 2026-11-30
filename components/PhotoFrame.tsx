'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, Droplets, Layers, Truck, Users } from 'lucide-react';

export type PhotoPlaceholderKind = 'fleet' | 'team' | 'yard' | 'camera' | 'gallery';

interface PhotoFrameProps {
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  placeholderKind?: PhotoPlaceholderKind;
  placeholderLabel?: string;
}

function PlaceholderIcon({ kind }: { kind: PhotoPlaceholderKind }) {
  const iconClass = 'h-7 w-7 text-sky-400';
  switch (kind) {
    case 'fleet':
      return <Truck className={iconClass} aria-hidden="true" />;
    case 'team':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'yard':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Camera className={iconClass} aria-hidden="true" />;
    default:
      return <Droplets className={iconClass} aria-hidden="true" />;
  }
}

export function PhotoFrame({
  src,
  alt,
  sizes,
  priority = false,
  className = '',
  imageClassName = 'object-cover object-center',
  placeholderKind = 'gallery',
  placeholderLabel,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = src?.trim() ?? '';
  const showImage = Boolean(cleanSrc) && !failed;

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <Image
          src={cleanSrc}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={imageClassName}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-slate-900 flex items-center justify-center ${className}`}
    >
      {/* Clean neutral architectural grid illustration */}
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`ph-grid-${placeholderKind}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient
            id={`ph-glow-${placeholderKind}`}
            cx="50%"
            cy="45%"
            r="60%"
          >
            <stop offset="0%" stopColor="rgba(2, 132, 199, 0.24)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="#0F172A" />
        <rect width="400" height="260" fill={`url(#ph-grid-${placeholderKind})`} />
        <rect width="400" height="260" fill={`url(#ph-glow-${placeholderKind})`} />
        <circle
          cx="200"
          cy="120"
          r="76"
          fill="none"
          stroke="rgba(56, 189, 248, 0.22)"
          strokeDasharray="4 5"
          strokeWidth="1.25"
        />
        <line
          x1="40"
          y1="210"
          x2="360"
          y2="210"
          stroke="rgba(148, 163, 184, 0.22)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="h-14 w-14 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center justify-center shadow-sm">
          <PlaceholderIcon kind={placeholderKind} />
        </div>
        {placeholderLabel && (
          <p className="mt-3 text-xs font-medium text-slate-300 max-w-[220px] leading-snug">
            {placeholderLabel}
          </p>
        )}
      </div>
    </div>
  );
}
