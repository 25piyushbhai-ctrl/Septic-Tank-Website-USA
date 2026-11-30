'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import type { ServiceId } from '@/lib/septicLogic';
import { useDispatchChat } from './DispatchChatContext';

interface HeroQuoteTriggerProps {
  label?: string;
  presetTopic?: { label: string; serviceId?: ServiceId };
  variant?: 'secondary' | 'dark' | 'link';
  className?: string;
}

export function HeroQuoteTrigger({
  label = 'Get Instant Quote',
  presetTopic,
  variant = 'secondary',
  className = '',
}: HeroQuoteTriggerProps) {
  const { openChat } = useDispatchChat();

  const baseStyles =
    variant === 'dark'
      ? 'inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm sm:text-base font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600'
      : variant === 'link'
        ? 'inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600'
        : 'inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 text-slate-900 text-sm sm:text-base font-semibold shadow-2xs transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600';

  return (
    <button
      type="button"
      onClick={() => openChat(presetTopic)}
      className={`${baseStyles} ${className}`}
    >
      <MessageSquare className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
