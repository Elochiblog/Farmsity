import { z } from 'zod';

/** Same rule everywhere a password is chosen (sign-up, reset). */
export const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters')
  .max(64, 'Keep it under 64 characters')
  .refine((v) => /[a-z]/i.test(v) && /\d/.test(v), 'Include at least one letter and one number');

export const PASSWORD_HINT = 'At least 8 characters, with a letter and a number.';

export interface PasswordHash {
  salt: string;
  hash: string;
}

const toHex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

/**
 * DEMO ONLY — salted SHA-256 so the in-browser demo never stores a password as typed.
 * TODO(Phase 2): the API hashes on the server (Argon2id / bcrypt) with rate limiting; delete this.
 */
export async function hashPassword(password: string, salt = crypto.randomUUID()) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return { salt, hash: toHex(await crypto.subtle.digest('SHA-256', data)) } satisfies PasswordHash;
}

export async function verifyPassword(password: string, stored: PasswordHash) {
  return (await hashPassword(password, stored.salt)).hash === stored.hash;
}
