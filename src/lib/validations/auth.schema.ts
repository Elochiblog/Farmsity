import { z } from 'zod';

/*
 * Sign-in rules. The API (farmsity-api/src/common/schemas/shared.schema.ts) checks the same rules
 * with the same messages — change both together.
 */

/** Nigerian mobile: accepts 0801..., 801..., +234801... → normalised to +234XXXXXXXXXX */
export const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ''))
  .refine((v) => /^(\+?234|0)?[789][01]\d{8}$/.test(v), 'Enter a valid Nigerian phone number')
  .transform((v) => `+234${v.replace(/^(\+?234|0)/, '')}`);

/** The sign-in identifier: trimmed + lower-cased, so "Ada@Email.com " is the same account as "ada@email.com". */
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, 'Enter your email address')
  .max(254, 'Keep the email under 254 characters')
  .pipe(z.email('Enter a valid email address'));

/** Same rule everywhere a password is chosen (sign-up, reset, change). */
export const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters')
  .max(64, 'Keep it under 64 characters')
  .refine((v) => /[a-z]/i.test(v) && /\d/.test(v), 'Include at least one letter and one number');

export const PASSWORD_HINT = 'At least 8 characters, with a letter and a number.';

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password'),
});
export type SignInValues = z.input<typeof signInSchema>;

export const forgotPasswordSchema = z.object({ email: emailSchema });
export type ForgotPasswordValues = z.input<typeof forgotPasswordSchema>;

export const newPasswordSchema = z.object({ password: passwordSchema });
export type NewPasswordValues = z.input<typeof newPasswordSchema>;
