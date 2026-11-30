import type { Metadata } from 'next';
import '@fontsource-variable/outfit';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import clientConfig from '@/src/config/clientConfig';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';

const defaultTitle = `${clientConfig.companyName} | Septic Pumping & Repair in ${clientConfig.city}`;
const siteDescription = `Septic tank pumping, backup repair, drain field services, and septic inspections in ${clientConfig.city} and ${clientConfig.county}. Call ${clientConfig.phoneNumber}.`;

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
    >
      <body suppressHydrationWarning className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
