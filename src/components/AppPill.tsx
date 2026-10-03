import { Badge } from '@/components/ui/badge';

export type AppPillTone =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'warning'
  | 'info'
  | 'error'
  | 'neutral'
  | 'gold'
  | 'verified';

export interface AppPillProps {
  children: React.ReactNode;
  tone?: AppPillTone;
  icon?: React.ReactNode;
  /** Uppercase + tracking (status labels, "PREMIUM PLAN") */
  caps?: boolean;
  className?: string;
}

/** Pills / chips / small status labels. Wraps the shadcn <Badge>. */
export default function AppPill({
  children,
  tone = 'secondary',
  icon,
  caps,
  className,
}: AppPillProps) {
  return (
    <Badge variant={tone === 'primary' ? 'default' : tone} caps={caps} className={className}>
      {icon}
      {children}
    </Badge>
  );
}
