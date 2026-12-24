import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Newsreader, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MediMind — Elderly Medication Companion',
  description: 'MediMind helps elders manage medications by understanding why doses are missed, converting doctor notes, and planning for fasting days.',
  keywords: ['elderly care', 'medication adherence', 'health', 'accessibility', 'caregiver'],
  authors: [{ name: 'MediMind Team' }],
  creator: 'MediMind',
  publisher: 'MediMind',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://medimind.app',
    title: 'MediMind — Elderly Medication Companion',
    description: 'Understanding why elders miss doses, not just that they did.',
    siteName: 'MediMind',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediMind — Elderly Medication Companion',
    description: 'Understanding why elders miss doses, not just that they did.',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fefef8' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${newsreader.variable} ${jetbrains.variable} h-full antialiased text-base`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {/* Skip link for keyboard navigation */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Live region for screen reader announcements */}
        <div id="live-region" className="live-region" aria-live="polite" aria-atomic="true" />

        {children}
      </body>
    </html>
  );
}