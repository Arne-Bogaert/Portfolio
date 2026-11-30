import React from 'react';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { siteConfig } from '@/lib/config';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

const title = `${siteConfig.name} | ${siteConfig.role} & ${siteConfig.roleSecondary}`;
const description =
  'Portfolio of Arne Bogaert, Applied Computer Science student at HoGent. Projects in data engineering, AI and fullstack web development.';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  keywords: [
    'Arne Bogaert',
    'AI engineer',
    'data engineer',
    'fullstack developer',
    'web developer',
    'portfolio',
    'HoGent',
    'Belgium',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  openGraph: {
    type: 'website',
    url: siteConfig.siteUrl,
    title,
    description,
    siteName: siteConfig.name,
    images: [{ url: '/arne-profile.jpg', alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/arne-profile.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      { url: '/favicon/favicon.ico' },
    ],
    apple: '/apple-icon.png',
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
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
