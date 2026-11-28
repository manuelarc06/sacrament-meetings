
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Suspense } from 'react';

import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),

  title: {
    default: 'Sacrament Meeting Planner',
    template: '%s | Sacrament Meeting Planner',
  },

  description:
    'Plan, organize, and review sacrament meeting programs.',

  openGraph: {
    title: 'Sacrament Meeting Planner',
    description:
      'Plan, organize, and review sacrament meeting programs.',
    siteName: 'Sacrament Meeting Planner',
    images: ['/opengraph-image.jpg'],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.className} min-h-screen bg-stone-50 text-stone-900`}>
        <div className="flex min-h-screen flex-col">

          <Suspense
            fallback={
              <header className="border-b border-stone-200 bg-white">
                <div className="mx-auto max-w-6xl px-6 py-8">
                  <p className="text-sm font-medium uppercase tracking-widest text-amber-800">
                    Sacrament Meeting Planner
                  </p>
                  <p className="text-2xl font-bold text-stone-900">
                    Ward Meeting Programs
                  </p>
                </div>
              </header>
            }
          >
            <Header />
          </Suspense>

          <main className="flex-1">
            {children}
          </main>

          <Footer />

        </div>
      </body>
    </html>
  );
}
