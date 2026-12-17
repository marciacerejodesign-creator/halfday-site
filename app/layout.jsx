import { Inter, Roboto_Condensed, Space_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });
const head = Roboto_Condensed({ subsets: ['latin'], weight: ['700'], variable: '--font-head', display: 'swap' });
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://halfday.nelsonpina.workers.dev';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Halfday: the day rate calculator for freelancers',
    template: '%s · Halfday',
  },
  description:
    'Stop undercharging. Halfday works out your freelance day rate in under a minute: take home plus costs, divided by the days you really bill. Free, no account.',
  applicationName: 'Halfday',
  keywords: ['day rate calculator', 'freelance day rate', 'freelancer rates', 'what to charge', 'freelance designer pricing'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Halfday',
    title: 'Stop undercharging. Halfday works out your day rate.',
    description: 'The day rate app for freelancers. Work out what to charge in under a minute.',
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stop undercharging. Halfday works out your day rate.',
    description: 'The day rate app for freelancers. Work out what to charge in under a minute.',
  },
};

export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${head.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
