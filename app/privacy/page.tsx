import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Info, ShieldCheck } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${clientConfig.companyName} in ${clientConfig.city}. Learn how customer quote and dispatch inquiry information is handled.`,
};

export default function PrivacyPolicyPage() {
  const telHref = formatTelHref(clientConfig.phoneNumber);

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-sky-700">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Legal &amp; Data Practices</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Privacy Policy
            </h1>
            <p className="text-sm text-slate-600">
              {clientConfig.companyName} · {clientConfig.city}
            </p>
          </header>

          {clientConfig.demoMode && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
              <Info
                className="h-4 w-4 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                <strong>Demo Preview Notice:</strong> This website is currently
                running in demo preview mode for {clientConfig.companyName}.
                Information entered in the estimate form or dispatch assistant
                stays in your browser and is not transmitted to any external
                server. Before public launch, review and customize this policy
                with your legal advisor.
              </p>
            </div>
          )}

          <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                1. Information You Provide
              </h2>
              <p>
                When you request a septic service quote, schedule pumping, or
                contact {clientConfig.companyName} by phone, email, or online
                form, you may provide your name, phone number, email address,
                service area or property address, and details about your septic
                system or drain issue.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                2. How We Use Your Information
              </h2>
              <p>
                We use the information you submit solely to prepare upfront
                service estimates, coordinate technician dispatch across{' '}
                {clientConfig.county}, send appointment confirmations or
                inspection reports, and respond to customer support questions.
                We do not sell or rent customer contact information to third
                parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                3. Browser Storage &amp; Convenience Features
              </h2>
              <p>
                This website may store temporary form progress in your browser
                so you do not lose your estimate details if you refresh the page
                before submitting. You can clear this information at any time
                through your browser settings.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                4. Phone &amp; Email Communications
              </h2>
              <p>
                By submitting a service request or calling{' '}
                {clientConfig.companyName}, you authorize us to contact you by
                phone, text message, or email regarding your requested estimate
                or appointment. You may opt out of non-essential follow-ups at
                any time by replying or contacting our office.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-950">
                5. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or would like to
                update or delete your contact information, please reach out to
                our office:
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm space-y-1">
                <p className="font-semibold text-slate-950">
                  {clientConfig.companyName}
                </p>
                <p>{clientConfig.streetAddress}</p>
                <p>
                  Phone:{' '}
                  <a
                    href={telHref}
                    className="font-mono font-semibold text-sky-700 hover:underline"
                  >
                    {clientConfig.phoneNumber}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${clientConfig.email}`}
                    className="font-medium text-sky-700 hover:underline"
                  >
                    {clientConfig.email}
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
