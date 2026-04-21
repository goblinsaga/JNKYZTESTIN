import type { Metadata } from 'next';
import { Anta } from 'next/font/google';
import './globals.css';
import ScrollToTopButton from '../hooks/ScrollToTopButton';
import ThirdwebClient from './thirdweb-provider';

const genos = Anta({
  subsets: ['latin'],
  weight: '400'
});

export const metadata: Metadata = {
  title: 'JNKYZ',
  description: 'Each JNKYZ is a digital entity born from neglect and noise. No roadmap promises. No fake utility.',
  keywords: ['ApeChain', 'NFTs', 'Staking'],

  metadataBase: new URL('https://jnkyz.com'),
  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'JNKYZ',
    description: 'Each JNKYZ is a digital entity born from neglect and noise. No roadmap promises. No fake utility.',
    url: 'https://jnkyz.com',
    siteName: 'JNKYZ',
    images: [
      {
        url: '/social-icon.png',
        width: 1200,
        height: 630,
        alt: 'JNKYZ',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    site: '@JNKYZ420',
    creator: '@OutlawDT29',
    title: 'JNKYZ',
    description: 'Each JNKYZ is a digital entity born from neglect and noise. No roadmap promises. No fake utility.',
    images: ['/social-icon.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body className={`${genos.className} overflow-x-hidden`}>
        <ThirdwebClient>
          {children}
          <ScrollToTopButton />
        </ThirdwebClient>
      </body>
    </html>
  );
}