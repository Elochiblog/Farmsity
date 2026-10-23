'use client';

import { Clock } from 'lucide-react';
import AppCard from '@/components/AppCard';
import AppSwitchRow from '@/components/AppSwitchRow';
import { useToast } from '@/components/ToastProvider';
import { DELIVERY_WINDOWS } from '@/lib/constants';
import { useDeliverySettings, usePlatformSettings } from '@/lib/settings/usePlatformSettings';

/** Which time slots buyers can pick at checkout. Saves on each toggle; one must stay open. */
export default function DeliveryWindowsCard() {
  const { windows } = useDeliverySettings();
  const setWindow = usePlatformSettings((s) => s.setWindow);
  const { showSuccess } = useToast();

  return (
    <AppCard as="section" icon={Clock} title="Delivery Windows">
      <p className="b2-r -mt-2 text-ts">
        Buyers choose one of these for next-day delivery. Close a window when riders or farmers
        can&apos;t cover it.
      </p>
      <ul className="mt-2 divide-y">
        {DELIVERY_WINDOWS.map((w, i) => {
          const open = windows.includes(w);
          const last = open && windows.length === 1;
          return (
            <li key={w}>
              <AppSwitchRow
                label={w}
                hint={
                  last
                    ? 'The last open window · keep at least one'
                    : i === 0
                      ? 'Earliest · freshest (harvested at dawn)'
                      : open
                        ? 'Open at checkout'
                        : 'Closed'
                }
                checked={open}
                disabled={last}
                onCheckedChange={(on) => {
                  // TODO(Phase 4): PATCH /admin/settings { deliveryWindows }
                  setWindow(w, on);
                  showSuccess(
                    `${w} ${on ? 'opened' : 'closed'}`,
                    'Checkout updates straight away.',
                  );
                }}
              />
            </li>
          );
        })}
      </ul>
    </AppCard>
  );
}
