'use client';

import { useTransition } from 'react';
import { logout } from '@/lib/auth/actions';
import { snapshotAccounts } from '@/lib/auth/demoAccounts';
import { useBasket } from '@/lib/basket/useBasket';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';

/**
 * Log out: wipe this device's per-session data (basket, demo orders, addresses, profile edits) so the next person
 * on a shared phone starts clean, then clear the session cookies on the server.
 */
export function useLogout() {
  const [pending, start] = useTransition();
  const run = () =>
    start(async () => {
      snapshotAccounts(); // DEMO: keep this account's edits for the next sign-in
      useBasket.getState().clear();
      usePlacedOrders.persist.clearStorage();
      usePlacedOrders.setState({ orders: [] });
      useSavedAddresses.persist.clearStorage();
      useProfileEdits.persist.clearStorage();
      useProfileEdits.setState({ byUser: {} });
      await logout();
    });
  return { logout: run, pending };
}
