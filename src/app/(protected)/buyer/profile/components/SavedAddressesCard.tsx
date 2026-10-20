'use client';

import { useState } from 'react';
import { ChevronRight, MapPin, Plus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import AppPill from '@/components/AppPill';
import { useToast } from '@/components/ToastProvider';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useSavedAddresses,
  useSavedAddressesHydrated,
  type SavedAddress,
} from '@/lib/profile/useSavedAddresses';
import AddressDialog from './AddressDialog';

export default function SavedAddressesCard() {
  const hydrated = useSavedAddressesHydrated();
  const { addresses, save, remove } = useSavedAddresses();
  const [dialog, setDialog] = useState<{ open: boolean; address?: SavedAddress }>({ open: false });
  const { showSuccess, showToast } = useToast();

  return (
    <AppCard
      as="section"
      title={
        <span className="flex items-center gap-2.5">
          <MapPin className="size-5 text-primary" aria-hidden />
          Saved Addresses
        </span>
      }
      action={
        <AppButton
          variant="outline"
          size="sm"
          startIcon={<Plus />}
          onClick={() => setDialog({ open: true })}
        >
          Add
        </AppButton>
      }
    >
      {!hydrated ? (
        <div className="space-y-3">
          <Skeleton className="h-14 rounded-lg" />
          <Skeleton className="h-14 rounded-lg" />
        </div>
      ) : addresses.length === 0 ? (
        <p className="b2-r rounded-btn-radius border border-dashed px-4 py-6 text-center text-ts">
          No saved addresses yet. Add one to check out faster.
        </p>
      ) : (
        <ul className="-mx-2 divide-y">
          {addresses.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setDialog({ open: true, address: a })}
                aria-label={`Edit ${a.label} address`}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-3.5 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="b2-b text-text">{a.label}</span>
                    {a.primary && (
                      <AppPill tone="verified" caps>
                        Primary
                      </AppPill>
                    )}
                  </span>
                  <span className="f1-r mt-0.5 block truncate text-ts">
                    {a.address}
                    {a.landmark && ` · ${a.landmark}`}
                  </span>
                  {a.instructions && (
                    <span className="f1-r mt-0.5 block truncate text-ts italic">
                      “{a.instructions}”
                    </span>
                  )}
                </span>
                <ChevronRight className="size-4 shrink-0 text-ts" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}

      <AddressDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        address={dialog.address}
        onSave={(values) => {
          save(values, dialog.address?.id);
          showSuccess(dialog.address ? 'Address updated' : 'Address added', values.label);
        }}
        onDelete={() => {
          const a = dialog.address;
          if (!a) return;
          remove(a.id);
          showToast({
            type: 'info',
            title: `${a.label} address deleted`,
            action: { label: 'Undo', onClick: () => save(a) },
          });
        }}
      />
    </AppCard>
  );
}
