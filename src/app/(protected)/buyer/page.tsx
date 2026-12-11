import { getSession, isBusiness } from '@/lib/auth/session';
import { farmerById, products } from '@/lib/data/mock.data';
import { buyerWeek } from '@/lib/delivery/schedule';
import { greeting } from '@/lib/utils';
import BusinessHome from './components/BusinessHome';
import HouseholdHome from './components/HouseholdHome';

/** Buyer home: one route, two layouts (kitchens and homes). Dates are worked out on the server. */
export default async function BuyerHomePage() {
  const user = await getSession();
  const hello = greeting();

  if (isBusiness(user)) {
    return (
      <BusinessHome
        userId={user.id}
        businessName={user.businessName ?? user.name}
        businessType={user.businessType ?? 'Business'}
        location={user.location ?? 'Lagos'}
        greeting={hello}
        month={new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'Africa/Lagos' }).format(
          new Date(),
        )}
      />
    );
  }

  return (
    <HouseholdHome
      userId={user.id}
      firstName={user.name.split(' ')[0]}
      location={user.location ?? 'Lagos'}
      greeting={hello}
      week={buyerWeek()}
      produce={products
        .filter((p) => p.stock !== 'out_of_stock')
        .slice(0, 4)
        .map((p) => ({ product: p, farmer: farmerById(p.farmerId) }))}
    />
  );
}
