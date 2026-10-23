import AppPill, { type AppPillTone } from '@/components/AppPill';
import type { FlagSeverity } from '@/lib/data/mock.data';

const TONE: Record<FlagSeverity, AppPillTone> = { high: 'error', medium: 'gold', low: 'neutral' };

export default function FlagSeverityPill({ severity }: { severity: FlagSeverity }) {
  return (
    <AppPill tone={TONE[severity]} caps>
      {severity}
    </AppPill>
  );
}
