import { CircleCheck } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import { cn } from '@/lib/utils';

/**
 * Split auth layout from the Figma: brand panel (green) + form card (cream).
 * Mobile: compact brand header on top, form below. Desktop: 50/50 split.
 */
export default function AuthShell({
  title,
  description,
  points,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  points?: string[];
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="bg-primary px-5 py-8 text-white sm:px-10 lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
        <AppLogo tone="white" />
        <div className="mt-6 space-y-4 lg:mt-12">
          <h1 className="h2-b">{title}</h1>
          {description && <p className="b1-r max-w-md text-white/75">{description}</p>}
          {points && (
            <ul className="hidden space-y-3 pt-4 lg:block">
              {points.map((p) => (
                <li key={p} className="b2-r flex items-start gap-3 text-white/85">
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-white" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
      <main
        className={cn(
          'flex items-start justify-center bg-cream px-4 py-8 sm:px-8 lg:items-center',
          className,
        )}
      >
        <div className="w-full max-w-md rounded-app-radius bg-white p-6 shadow-lg sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
