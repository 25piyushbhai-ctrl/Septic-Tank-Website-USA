import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import clientConfig from '@/src/config/clientConfig';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const defaultTitle = `${clientConfig.companyName} | 24/7 Septic Pumping & Repair in ${clientConfig.city}`;
const siteDescription = `Licensed & insured septic tank pumping, 24/7 emergency backup repair, drain field installation, and real estate septic inspections in ${clientConfig.city} and ${clientConfig.county}. Call ${clientConfig.phoneNumber}.`;

export const metadata: Metadata = {
  title: {
    template: `%s | ${clientConfig.companyName}`,
    default: defaultTitle,
  },
  description: siteDescription,
  robots: clientConfig.demoMode
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: defaultTitle,
    description: siteDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
