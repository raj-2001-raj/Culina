import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { GA_ID } from '@/lib/gtag';
import './globals.css';

export const metadata: Metadata = {
  title: 'Culina — The Autonomous Kitchen Intelligence Platform',
  description:
    "Stop managing your kitchen. Let your kitchen manage you. Culina is the world's first hardware-agnostic, LLM-powered Kitchen Intelligence Platform that eliminates food waste, automates meal planning, and handles grocery shopping autonomously.",
  keywords: [
    'smart kitchen',
    'food waste',
    'meal planning',
    'autonomous grocery',
    'kitchen AI',
    'nutrition AI',
    'Culina',
  ],
  openGraph: {
    title: 'Culina — The Autonomous Kitchen Intelligence Platform',
    description: 'Stop managing your kitchen. Let your kitchen manage you.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Culina',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Culina — The Autonomous Kitchen Intelligence Platform',
    description: 'Stop managing your kitchen. Let your kitchen manage you.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
