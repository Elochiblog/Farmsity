import { z } from 'zod';
import { WEEKDAYS } from '@/lib/business/useStandingOrders';

export const standingOrderSchema = z.object({
  name: z.string().trim().min(2, 'Give this order a name').max(40, 'Keep it under 40 characters'),
  days: z.array(z.enum(WEEKDAYS)).min(1, 'Pick at least one delivery day'),
  lines: z
    .array(z.object({ productId: z.string(), quantity: z.number().int().positive() }))
    .min(1, 'Add at least one item'),
  active: z.boolean(),
});
export type StandingOrderValues = z.infer<typeof standingOrderSchema>;
