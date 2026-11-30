import React from 'react';
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { ServiceAreaMap } from '@/components/ServiceAreaMap';

export const metadata: Metadata = { title: 'Contact', description: `Contact ${clientConfig.companyName} in ${clientConfig.city}.` };
export default function ContactPage() {
  const c = clientConfig;
  return <section className="bg-[#F8FAFC] py-14 sm:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><p className="text-sm font-semibold text-sky-700">Get in touch</p><h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">Contact {c.companyName}</h1><p className="text-slate-600 mt-4 max-w-2xl">For service questions or a sewage backup, call us directly. For your safety, stop using water and avoid contact with sewage.</p><div className="grid lg:grid-cols-2 gap-8 mt-10 items-start"><div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"><h2 className="font-display font-bold text-2xl">Contact &amp; hours</h2><div className="flex gap-3"><Phone className="text-sky-700 shrink-0"/><div><p className="text-sm text-slate-600">Phone</p><a href={formatTelHref(c.phoneNumber)} className="inline-flex min-h-11 items-center text-2xl font-bold text-slate-950 hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700">{c.phoneNumber}</a></div></div><div className="flex gap-3"><Mail className="text-sky-700 shrink-0"/><div><p className="text-sm text-slate-600">Email</p><a href={`mailto:${c.email}`} className="inline-flex min-h-11 items-center text-slate-900 font-semibold break-all hover:underline">{c.email}</a></div></div><div className="flex gap-3"><Clock className="text-sky-700 shrink-0"/><div><p className="text-sm text-slate-600">Hours</p><p>{c.emergencyHours}</p><p>{c.officeHours}</p></div></div><div className="flex gap-3"><MapPin className="text-sky-700 shrink-0"/><div><p className="text-sm text-slate-600">Address</p><p>{c.streetAddress}</p></div></div></div>{c.serviceAreas.length > 0 && <ServiceAreaMap/>}</div></div></section>;
}
