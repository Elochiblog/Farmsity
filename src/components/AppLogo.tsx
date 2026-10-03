import Link from 'next/link';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';

type LogoTone = 'brand' | 'white' | 'mono';

/**
 * PLACEHOLDER mark based on logo concept 01 "The Joined Path".
 * When the final logo is ready, drop the SVG in src/assets/images/brand/ and swap it in here.
 */
export function AppLogoMark({
  className,
  tone = 'brand',
}: {
  className?: string;
  tone?: LogoTone;
}) {
  const stroke = tone === 'white' ? '#fff' : tone === 'mono' ? 'currentColor' : 'var(--primary)';
  const dot = tone === 'brand' ? 'var(--gold)' : stroke;
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn('size-7 shrink-0', className)}>
      <path
        d="M9 28V14c0-5 3.5-8.5 9-8.5h7"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M9 17h9" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <circle cx="23" cy="17" r="2.6" fill={dot} />
    </svg>
  );
}

export interface AppLogoProps {
  className?: string;
  tone?: LogoTone;
  /** Link target; pass null to render without a link */
  href?: string | null;
  showWordmark?: boolean;
}

export default function AppLogo({
  className,
  tone = 'brand',
  href = '/',
  showWordmark = true,
}: AppLogoProps) {
  const content = (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <AppLogoMark tone={tone} />
      {showWordmark && (
        <span
          className={cn(
            'text-xl font-extrabold tracking-tight',
            tone === 'white' ? 'text-white' : 'text-text',
          )}
        >
          {siteConfig.name}
        </span>
      )}
    </span>
  );
  return href ? (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className="rounded-md focus-visible:ring-2 focus-visible:ring-primary"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
