import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

/** "← All orders" link above a detail page. `inverse` sits on a green band (public farmer profile). */
export default function AppBackLink({
  href,
  children,
  tone = 'default',
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: 'default' | 'inverse';
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'b2-m inline-flex items-center gap-2 rounded-lg py-1 transition-colors outline-none focus-visible:ring-[3px]',
        tone === 'inverse'
          ? 'text-white/85 hover:text-white focus-visible:ring-white/40'
          : 'text-ts hover:text-primary focus-visible:ring-primary/30',
        className,
      )}
    >
      <ArrowLeft className="size-4" aria-hidden />
      {children}
    </Link>
  );
}
