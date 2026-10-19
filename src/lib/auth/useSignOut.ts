'use client';

import { useTransition } from 'react';
import { signOut } from '@/lib/auth/actions';
import { useBasket } from '@/lib/basket/useBasket';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';

/**
 * Log out: wipe this device's per-user data (basket, demo orders, addresses, profile edits) so the next person
 * on a shared phone starts clean, then clear the session cookies on the server.
 */
export function useSignOut() {
  const [pending, start] = useTransition();
  const run = () =>
    start(async () => {
      useBasket.getState().clear();
      usePlacedOrders.persist.clearStorage();
      usePlacedOrders.setState({ orders: [] });
      useSavedAddresses.persist.clearStorage();
      useProfileEdits.persist.clearStorage();
      useProfileEdits.setState({ byUser: {} });
      await signOut();
    });
  return { signOut: run, pending };
}
