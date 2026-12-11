import { nextDeliverySlot } from '@/lib/delivery/schedule';

/** Sign-in panel: the next delivery still open for orders, and its cut-off (Lagos time). */
export default function NextDeliveryCard() {
  const slot = nextDeliverySlot();
  if (!slot) return null;
  return (
    <div className="rounded-card bg-primary-dark px-6 py-5">
      <p className="b2-m tracking-wide text-cream/80 uppercase">Next delivery</p>
      <p className="b1-b mt-3 text-white xl:text-lg">{slot.delivery}</p>
      <p className="b2-r mt-2 text-white/85 xl:text-base">Cut-off: {slot.cutoff}</p>
    </div>
  );
}
