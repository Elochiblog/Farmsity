import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './globals.css';
import Provider from './provider';
import { siteConfig } from '@/lib/config/site.config';

// Spelled out (not REVIEW) so normal builds drop the import
const ReviewPill =
  process.env.NEXT_PUBLIC_REVIEW === 'true'
    ? (await import('@/components/ReviewPill')).default
    : null;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, locale: 'en_NG', type: 'website' },
  twitter: { site: '@farmsity' },
  // Logo Pack 04_Favicon (files in public/); favicon.ico holds the 16/32/48px sizes
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
};

/** Who we are, for search engines: links the site to our social profiles. */
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/apple-touch-icon.png`,
  email: siteConfig.support.email,
  sameAs: siteConfig.social.map((s) => s.href),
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
        <script
          type="application/ld+json"
          // Our own constant data, serialised: nothing from users goes in here
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, '\\u003c'),
          }}
        />
        <Provider>{children}</Provider>
        {ReviewPill && <ReviewPill />}
      </body>
    </html>
  );
}
