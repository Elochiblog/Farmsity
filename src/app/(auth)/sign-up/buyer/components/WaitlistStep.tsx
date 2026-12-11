'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppNote from '@/components/AppNote';
import { zoneFor } from '@/lib/delivery/zones';
import { fullAddress } from '@/lib/validations/profile.schema';
import DeliveryZoneNote from './DeliveryZoneNote';

/**
 * We don't deliver to this address yet: join the waitlist, or fix the address. Typing an address we
 * do cover switches the main button to Continue.
 */
export default function WaitlistStep({
  defaultAddress,
  home,
  onContinue,
  onJoin,
  onChangeAddress,
}: {
  defaultAddress: string;
  home: boolean;
  onContinue: (address: string) => void;
  onJoin: (address: string) => Promise<void>;
  onChangeAddress: () => void;
}) {
  const [address, setAddress] = useState(defaultAddress);
  const [error, setError] = useState<string>();
  const [joining, setJoining] = useState(false);
  const zone = zoneFor(address);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const parsed = fullAddress.safeParse(address);
        if (!parsed.success) return setError(parsed.error.issues[0]?.message);
        if (zone) return onContinue(parsed.data);
        setJoining(true);
        try {
          await onJoin(parsed.data);
        } catch {
          setJoining(false);
        }
      }}
      noValidate
      className="space-y-6"
    >
      <AppInput
        label="Delivery address"
        inputSize="lg"
        autoComplete="street-address"
        value={address}
        error={error}
        onChange={(e) => {
          setAddress(e.target.value);
          setError(undefined);
        }}
      />

      {zone ? (
        <DeliveryZoneNote zone={zone} home={home} />
      ) : (
        <AppNote tone="cream" title="We don't deliver to your area yet">
          Join the waitlist and we&apos;ll message you on WhatsApp when deliveries reach you.
        </AppNote>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
        <AppButton
          type="submit"
          size="lg"
          loading={joining}
          endIcon={zone ? <ArrowRight /> : undefined}
          className="h-13 rounded-xl px-8 text-base sm:text-lg"
        >
          {zone ? 'Continue' : 'Join the waitlist'}
        </AppButton>
        {!zone && (
          <AppButton variant="link" onClick={onChangeAddress} className="h-11 text-base sm:text-lg">
            Change address
          </AppButton>
        )}
      </div>
    </form>
  );
}
