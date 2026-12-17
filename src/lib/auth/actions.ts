'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ROLE_COOKIE, SESSION_COOKIE } from '@/lib/constants';

/**
 * Last step of logging out (after useLogout revoked the session in the API): makes sure no auth
 * cookie is left on this site, drops cached pages, and sends the user to sign-in.
 */
export async function finishLogout() {
  const jar = await cookies();
  for (const name of [SESSION_COOKIE, ROLE_COOKIE]) jar.delete(name);
  revalidatePath('/', 'layout');
  redirect('/sign-in?loggedOut=1');
}
