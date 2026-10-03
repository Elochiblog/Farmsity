import { z } from 'zod';

/** Nigerian mobile: accepts 0801..., 801..., +234801... → normalised to +234XXXXXXXXXX */
export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ''))
  .refine((v) => /^(\+?234|0)?[789][01]\d{8}$/.test(v), 'Enter a valid Nigerian phone number')
  .transform((v) => `+234${v.replace(/^(\+?234|0)/, '')}`);

export const phoneFormSchema = z.object({ phone: phoneSchema });
export type PhoneFormValues = z.input<typeof phoneFormSchema>;

export const otpSchema = z.object({ code: z.string().length(6, 'Enter the 6-digit code') });
