import type { Metadata } from 'next';
import {
  Fraunces,
  Montserrat,
  Plus_Jakarta_Sans,
  Poppins,
} from 'next/font/google';
import { SiteShell } from '@/components/layout/SiteShell';
import { siteSettings } from '@/data/siteSettings';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'German Kitchens, Fitted Wardrobes, Floorings | Kudos Interior Designs Harrow',
    template: `%s | ${siteSettings.brandName}`,
  },
  description: siteSettings.description,
  openGraph: {
    title: 'German Kitchens, Fitted Wardrobes, Floorings | Kudos Interior Designs Harrow',
    description: siteSettings.description,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${montserrat.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
