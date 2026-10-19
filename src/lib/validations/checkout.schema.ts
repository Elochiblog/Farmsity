import { z } from 'zod';
import { DELIVERY_WINDOWS } from '@/lib/constants';

/** Every method is paid inside Paystack's secure checkout — Farmsity never collects card details. */
export const PAYMENT_METHODS = ['card', 'transfer', 'ussd'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Paystack `channels` to open for each method, so the popup lands on the buyer's choice. */
export const PAYSTACK_CHANNELS: Record<PaymentMethod, string[]> = {
  card: ['card'],
  transfer: ['bank_transfer'],
  ussd: ['ussd', 'bank'],
};

export const checkoutSchema = z.object({
  address: z.string().trim().min(5, 'Enter your full street address'),
  area: z.string().trim().min(2, 'Enter your area or LGA'),
  landmark: z.string().trim().optional(),
  note: z.string().trim().max(200, 'Keep the note under 200 characters').optional(),
  window: z.enum(DELIVERY_WINDOWS, { message: 'Choose a delivery window' }),
  payment: z.enum(PAYMENT_METHODS),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
