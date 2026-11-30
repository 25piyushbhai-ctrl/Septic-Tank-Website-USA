import React from 'react';
import type { Metadata } from 'next';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';

export const metadata: Metadata = { title: 'Terms of Service' };
export default function LegalPage() {
  return <section className="py-16 bg-[#F8FAFC]"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10"><p className="text-sm font-semibold text-sky-700">{clientConfig.companyName}</p><h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">Terms of Service</h1><p className="text-slate-700 mt-6 leading-relaxed">This preview does not include a business-specific terms of service. The business should provide and review its own policy before publication.</p><p className="text-slate-700 mt-4">For questions, contact <a className="text-sky-800 underline" href={formatTelHref(clientConfig.phoneNumber)}>{clientConfig.phoneNumber}</a> or <a className="text-sky-800 underline break-all" href={`mailto:${clientConfig.email}`}>{clientConfig.email}</a>.</p></div></div></section>;
}
