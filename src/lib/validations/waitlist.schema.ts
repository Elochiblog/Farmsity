import { z } from 'zod';
import { emailSchema, phoneSchema } from './auth.schema';

/*
 * The pre-launch waitlist form. The API (farmsity-api/src/waitlist/waitlist.schemas.ts) checks the
 * same rules with the same messages: change both together.
 */

export const WAITLIST_ROLES = ['household', 'business', 'farmer'] as const;
export type WaitlistRole = (typeof WAITLIST_ROLES)[number];

export const waitlistSchema = z
  .object({
    role: z.enum(WAITLIST_ROLES, 'Choose who you are'),
    firstName: z.string().trim().min(2, 'Enter your first name').max(40),
    email: emailSchema,
    businessName: z.string().trim().max(60),
    area: z.string().trim().min(2, 'Tell us your area').max(80, 'Keep it under 80 characters'),
    /** Optional: '' means none */
    phone: z.union([z.literal(''), phoneSchema]),
    whatsappOptIn: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (v.role === 'business' && v.businessName.length < 2) {
      ctx.addIssue({ code: 'custom', path: ['businessName'], message: 'Enter your business name' });
    }
    if (v.whatsappOptIn && !v.phone) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Add your phone number for WhatsApp updates',
      });
    }
  });
export type WaitlistValues = z.input<typeof waitlistSchema>;
