import 'server-only';
import { cookies } from 'next/headers';
import { ACCOUNT_TYPE_COOKIE, ROLE_COOKIE } from '@/lib/constants';
import type { AccountType, Role, SessionUser } from '@/types/auth.types';

/**
 * TEMPORARY mock session.
 * Replace with the real auth provider (phone + OTP) in Phase 2.
 * Every page/layout reads the user through this one function, so swapping
 * the implementation later does not touch any UI code.
 */
export async function getSession(): Promise<SessionUser> {
  const jar = await cookies();
  const role = (jar.get(ROLE_COOKIE)?.value as Role | undefined) ?? 'buyer';
  const accountType =
    (jar.get(ACCOUNT_TYPE_COOKIE)?.value as AccountType | undefined) ?? 'household';

  if (role === 'farmer') {
    return {
      id: 'f_1',
      name: 'Mama Toyin Adeyemi',
      phone: '+2348010000001',
      role,
      location: 'Abeokuta, Ogun State',
    };
  }
  if (role === 'admin') {
    return { id: 'a_1', name: 'Farmsity Ops', phone: '+2348010000002', role };
  }
  return accountType === 'business'
    ? {
        id: 'b_1',
        name: 'Caroline Eze',
        businessName: 'Mama Caro Catering',
        businessType: 'Caterer',
        plan: 'premium',
        phone: '+2348010000003',
        email: 'orders@mamacaro.ng',
        memberSince: '2024-03-02',
        role,
        accountType,
        location: 'Ikeja, Lagos',
      }
    : {
        id: 'c_1',
        name: 'Adaeze Okonkwo',
        phone: '+2348012345678',
        email: 'adaeze@email.com',
        memberSince: '2024-01-15',
        role,
        accountType,
        location: 'Lekki Phase 1',
      };
}

export function isBusiness(user: SessionUser) {
  return user.role === 'buyer' && user.accountType === 'business';
}
