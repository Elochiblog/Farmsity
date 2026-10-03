'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { ACCOUNT_TYPE_COOKIE } from '@/lib/constants';
import type { AccountType } from '@/types/auth.types';

/** DEMO ONLY — flips the mocked buyer account type so the vendor layer can be previewed. */
export async function setDemoAccountType(type: AccountType) {
  const jar = await cookies();
  jar.set(ACCOUNT_TYPE_COOKIE, type, { path: '/', sameSite: 'lax' });
  revalidatePath('/buyer', 'layout');
}
