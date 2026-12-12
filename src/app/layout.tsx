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
    default: 'German Kitchens, Flooring & Quality Fitted Wardrobes Harrow',
    template: `%s | ${siteSettings.brandName}`,
  },
  description: siteSettings.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-270.png', type: 'image/png', sizes: '270x270' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'German Kitchens, Flooring & Quality Fitted Wardrobes Harrow',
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
