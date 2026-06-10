import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://newclearfx.com'),
  title: 'Newclear FX | Professional Forex Signals & Trading Education',
  description: 'Join 15,000+ traders using institutional-grade forex signals, real-time market analysis, and expert education. 87% win rate with verified track record.',
  keywords: ['forex signals', 'trading education', 'currency trading', 'forex analysis', 'trading community'],
  authors: [{ name: 'Newclear FX' }],
  creator: 'Newclear FX',
  publisher: 'Newclear FX',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://newclearfx.com',
    siteName: 'Newclear FX',
    title: 'Newclear FX | Professional Forex Signals & Trading Education',
    description: 'Join 15,000+ traders using institutional-grade forex signals, real-time market analysis, and expert education.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Newclear FX - Professional Forex Signals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Newclear FX | Professional Forex Signals',
    description: 'Join 15,000+ traders using institutional-grade forex signals and expert education.',
    images: ['/og-image.png'],
    creator: '@newclearfx',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0f1a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
