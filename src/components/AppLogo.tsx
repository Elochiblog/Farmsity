import Image from 'next/image';
import Link from 'next/link';
import logoCream from '@/assets/images/brand/farmsity-logo-cream.svg';
import logoGreen from '@/assets/images/brand/farmsity-logo-green.svg';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';

/** brand → Farm Green on light surfaces · inverse → Harvest Cream on green or dark */
type LogoTone = 'brand' | 'inverse';

/** Farmsity wordmark (Logo Pack v1.0, 01_Wordmark). Brand rules: never stretch, recolour or retype it. */
const LOGO = { brand: logoGreen, inverse: logoCream };

export interface AppLogoProps {
  /** Size with a height class (default h-7); the width follows. Min. width on screen is 80px. */
  className?: string;
  tone?: LogoTone;
  /** Link target; pass null to render without a link */
  href?: string | null;
}

export default function AppLogo({ className, tone = 'brand', href = '/' }: AppLogoProps) {
  const content = (
    <Image
      src={LOGO[tone]}
      alt={siteConfig.name}
      loading="eager"
      className={cn('block h-7 w-auto shrink-0', className)}
    />
  );
  return href ? (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className="inline-block rounded-md focus-visible:ring-2 focus-visible:ring-primary"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
