import { Clock, MessageCircle, Phone, Star } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCard from '@/components/AppCard';
import { initials } from '@/lib/utils';
import type { Rider } from '@/types/order.types';

/**
 * The delivery rider — avatar, rating, Call (tel:) and Chat (WhatsApp). Before one is assigned it
 * shows `pendingText` (buyer tracking, Ops order view).
 */
export default function AppRiderCard({
  rider,
  title = 'Your Rider',
  pendingText = 'A rider is assigned on the morning of delivery.',
  className,
}: {
  rider?: Rider;
  title?: string;
  pendingText?: string;
  className?: string;
}) {
  if (!rider) {
    return (
      <AppCard as="section" title={title} className={className}>
        <p className="b2-r flex items-start gap-2.5 text-ts">
          <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {pendingText}
        </p>
      </AppCard>
    );
  }

  const digits = rider.phone.replace(/\D/g, '');
  return (
    <AppCard as="section" title={title} className={className}>
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-soil text-base font-bold text-white">
          {initials(rider.name)}
        </span>
        <div className="min-w-0">
          <p className="b1-b truncate text-text">{rider.name}</p>
          <p className="f1-r flex items-center gap-1 text-ts">
            <Star className="size-3.5 fill-gold text-gold" aria-hidden />
            <span className="num">{rider.rating.toFixed(1)}</span> ·{' '}
            <span className="num">{rider.deliveries}</span> deliveries
          </p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <AppButton
          variant="secondary"
          size="lg"
          href={`tel:${rider.phone}`}
          startIcon={<Phone />}
          aria-label={`Call ${rider.name}`}
        >
          Call
        </AppButton>
        <AppButton
          variant="secondary"
          size="lg"
          href={`https://wa.me/${digits}`}
          target="_blank"
          startIcon={<MessageCircle />}
          aria-label={`Chat with ${rider.name} on WhatsApp`}
        >
          Chat
        </AppButton>
      </div>
    </AppCard>
  );
}
