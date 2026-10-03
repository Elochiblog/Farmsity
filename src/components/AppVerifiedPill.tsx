import { ShieldCheck } from 'lucide-react';
import AppPill from '@/components/AppPill';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';

/** Core trust signal — must appear near every produce item (brand brief). */
export default function AppVerifiedPill({
  className,
  overlay = false,
}: {
  className?: string;
  overlay?: boolean;
}) {
  return (
    <AppPill
      tone="verified"
      caps
      icon={<ShieldCheck aria-hidden />}
      className={cn(overlay && 'border-white/60 bg-white/90 backdrop-blur', className)}
    >
      {siteConfig.verifiedLabel}
    </AppPill>
  );
}
