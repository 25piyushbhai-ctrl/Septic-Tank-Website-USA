import React from 'react';
import type { Metadata } from 'next';
import { ArrowRight, Phone } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { SERVICES } from '@/lib/siteData';
import { ServiceIcon } from '@/components/ServiceIcon';
import { PhotoFrame } from '@/components/PhotoFrame';

export const metadata: Metadata = { title: 'Septic Services', description: `Explore septic and wastewater services in ${clientConfig.city}.` };
export default function ServicesPage() {
  const c = clientConfig;
  const media = {
    'septic-pumping': { src: c.photos.pumpout, label: c.photos.alt?.pumpout || 'Septic pumping photo', kind: 'gallery' as const },
    'drain-field': { src: c.photos.drainField, label: c.photos.alt?.drainField || 'Drain field photo', kind: 'yard' as const },
    'camera-inspection': { src: c.photos.camera, label: c.photos.alt?.camera || 'Sewer camera inspection photo', kind: 'camera' as const },
  };
  return <>
    <section className="bg-slate-950 text-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"><p className="text-sky-300 font-semibold text-sm">Septic &amp; wastewater care · {c.city}</p><h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mt-4">Septic services for your property</h1><p className="text-slate-300 mt-5 max-w-2xl leading-relaxed">Explore common services and signs to look for. Call to discuss your system, available services and pricing.</p><a href={formatTelHref(c.phoneNumber)} className="inline-flex min-h-12 items-center gap-2 mt-7 rounded-lg bg-[#C2410C] px-5 text-white font-semibold hover:bg-[#9A3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><Phone size={18}/> {c.phoneNumber}</a><nav aria-label="Jump to service" className="flex flex-wrap gap-2 mt-10">{SERVICES.map(s => <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 items-center px-4 rounded-lg bg-slate-800 text-sm font-semibold hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300">{s.shortTitle}</a>)}</nav></div></section>
    <section className="bg-[#F8FAFC] py-16"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">{SERVICES.map(s => { const photo = media[s.id as keyof typeof media]; return <article key={s.id} id={s.id} className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 overflow-hidden"><div className="p-6 sm:p-8 border-b border-slate-200 bg-slate-50 flex gap-4 items-start"><div className="h-12 w-12 bg-slate-900 text-sky-300 rounded-xl flex items-center justify-center shrink-0"><ServiceIcon id={s.id} className="h-5 w-5"/></div><div><p className="text-sm font-semibold text-sky-700">Service {s.number}{s.warranty && ` · ${s.warranty}`}</p><h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">{s.title}</h2></div></div><div className="p-6 sm:p-8 grid lg:grid-cols-2 gap-8 items-center"><div className="space-y-4"><p className="font-semibold text-slate-900">{s.tagline}</p><p className="text-slate-600 leading-relaxed">{s.description}</p><h3 className="font-display font-bold text-lg pt-2">When to consider this service</h3><ul className="space-y-2 text-sm text-slate-700">{s.signsYouNeedIt.map(sign => <li key={sign} className="flex gap-2"><span className="text-orange-700">•</span>{sign}</li>)}</ul><a href={formatTelHref(c.phoneNumber)} className="inline-flex min-h-11 items-center gap-2 text-sky-800 font-semibold hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700">Discuss this service <ArrowRight size={17}/></a></div>{photo && <PhotoFrame src={photo.src ?? ''} alt={`${photo.label} — ${c.companyName}`} sizes="(max-width: 1024px) 100vw, 50vw" placeholderKind={photo.kind} placeholderLabel={photo.label} className="aspect-[4/3] rounded-xl w-full" imageClassName="object-cover object-center"/>}</div></article>})}</div></section>
  </>;
}
