import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegistration } from '@/components/layout/ServiceWorkerRegistration';

export const metadata: Metadata = {
  title: 'HN Revamped — Intelligent Hacker News Reader',
  description:
    'A fast, readable, Google Material-inspired Hacker News client with Split-Pane & Zen modes, E-Reader & Code themes, and built-in Article Reader View.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'HN Revamped',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png?v=2', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: ['/icon.svg'],
    apple: [
      { url: '/icons/icon-192.png?v=2', type: 'image/png', sizes: '192x192' },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#101114',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <meta name="color-scheme" content="light dark" />
        <link
          rel="preload"
          href="/fonts/icons/MaterialSymbolsRounded.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..600&family=Lora:ital,wght@0,400..700;1,400..600&family=Merriweather:ital,wght@0,400;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Source+Sans+3:ital,wght@0,400..700;1,400..600&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
