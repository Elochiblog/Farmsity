import type { Role, SessionUser } from '@/types/auth.types';

/** Design-review stand-ins (nobody signed in): one per portal, and a home or business buyer. */
export function demoUser(path: string, account?: string): SessionUser {
  const portal = path.split('/')[1] as Role;
  const base = { emailVerified: true, hasPassword: true, memberSince: '2024-01-15' };
  if (portal === 'farmer') {
    return {
      ...base,
      id: 'f_1',
      name: 'Mama Toyin Adeyemi',
      firstName: 'Mama Toyin',
      lastName: 'Adeyemi',
      email: 'toyin-adeyemi@farmsity.test',
      phone: '+2348010000001',
      role: 'farmer',
      location: 'Abeokuta, Ogun State',
      verified: true,
    };
  }
  if (portal === 'admin') {
    return {
      ...base,
      id: 'a_1',
      name: 'Farmsity Ops',
      firstName: 'Farmsity',
      lastName: 'Ops',
      email: 'ops@farmsity.com',
      phone: '+2348010000002',
      role: 'admin',
    };
  }
  if (account === 'business') {
    return {
      ...base,
      id: 'b_1',
      name: 'Caroline Eze',
      firstName: 'Caroline',
      lastName: 'Eze',
      email: 'orders@mamacaro.ng',
      phone: '+2348010000003',
      role: 'buyer',
      accountType: 'business',
      businessName: 'Mama Caro Catering',
      businessType: 'Caterer',
      plan: 'growth',
      location: 'Ikeja, Lagos',
    };
  }
  return {
    ...base,
    id: 'c_1',
    name: 'Adaeze Okonkwo',
    firstName: 'Adaeze',
    lastName: 'Okonkwo',
    email: 'adaeze@email.com',
    phone: '+2348012345678',
    role: 'buyer',
    accountType: 'household',
    location: 'Lekki Phase 1',
  };
}
