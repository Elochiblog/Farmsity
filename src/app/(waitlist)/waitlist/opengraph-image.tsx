import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/config/site.config';

/** The card social apps show for /waitlist links (WhatsApp, X, Facebook, LinkedIn). Built once. */
export const alt = `Join the ${siteConfig.name} waitlist: fresh food from farms you know by name`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const asset = (path: string) => readFile(join(process.cwd(), path));
  const font = (weight: 400 | 700) =>
    asset(
      `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${weight}-normal.woff`,
    );
  const [logo, regular, bold] = await Promise.all([
    asset('src/assets/images/brand/farmsity-logo-cream.svg'),
    font(400),
    font(700),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#14532d',
        color: '#ffffff',
        fontFamily: 'Plus Jakarta Sans',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Wordmark 3803×965: keep the ratio (brand rule: never stretch it) */}
        <img src={logoSrc} width={300} height={76} alt="" />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 24px',
            borderRadius: 999,
            border: '2px solid #2e8b57',
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#c17f24' }} />
          {`Launching soon in ${siteConfig.launchCity}`}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>
          Fresh food from farms you know by name.
        </div>
        <div style={{ fontSize: 32, color: '#f0edd8', maxWidth: 940, lineHeight: 1.35 }}>
          {`Verified farms in Ogun and Oyo, delivered to ${siteConfig.launchCity} homes and kitchens.`}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'flex',
            padding: '20px 36px',
            borderRadius: 16,
            background: '#c17f24',
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Join the waitlist
        </div>
        <div style={{ fontSize: 28, color: '#f0edd8' }}>{siteConfig.slogan}</div>
      </div>
    </div>,
    {
      ...size,
      // The brand typeface (static .woff files: the image renderer can't read the site's woff2)
      fonts: [
        { name: 'Plus Jakarta Sans', data: regular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
