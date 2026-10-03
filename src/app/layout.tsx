import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './globals.css';
import Provider from './provider';
import { siteConfig } from '@/lib/config/site.config';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, locale: 'en_NG', type: 'website' },
};

export const viewport: Viewport = {
  themeColor: '#1a6b3a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-NG">
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
