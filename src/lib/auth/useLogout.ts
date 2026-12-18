'use client';

import { useState } from 'react';
import { authApi } from '@/lib/api/auth.api';
import { ApiError } from '@/lib/api/client';
import { useBasket } from '@/lib/basket/useBasket';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';

/**
 * Log out: revoke the session in the API (which also clears the session cookies), wipe this
 * device's per-session data (basket, demo orders, addresses, profile edits) so the next person on a
 * shared phone starts clean, then load the sign-in page fresh.
 *
 * A full page load, not a router push or server action: the cookies are already gone, so any
 * request back to the dashboard would be bounced to sign-in by src/proxy.ts (that bounce is what
 * used to show "This page couldn't load"). The full load also drops every cached dashboard page.
 *
 * Throws when the API couldn't be reached, so the caller can say so: the user is still signed in.
 */
export function useLogout() {
  const [pending, setPending] = useState(false);
  const logout = async () => {
    setPending(true);
    try {
      await authApi.logout();
    } catch (e) {
      // 401: the session had already ended (expired or revoked elsewhere), which is fine
      if (!(e instanceof ApiError && e.status === 401)) {
        setPending(false);
        throw e;
      }
    }
    useBasket.getState().clear();
    usePlacedOrders.persist.clearStorage();
    usePlacedOrders.setState({ orders: [] });
    useSavedAddresses.persist.clearStorage();
    useProfileEdits.persist.clearStorage();
    useProfileEdits.setState({ byUser: {} });
    window.location.replace('/sign-in?loggedOut=1'); // stays "pending" until the page changes
  };
  return { logout, pending };
}
