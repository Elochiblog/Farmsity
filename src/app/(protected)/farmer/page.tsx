import type { Metadata } from 'next';
import { getSession } from '@/lib/auth/session';
import { farmerById, farmerClusterPoint } from '@/lib/data/mock.data';
import { farmerWeek } from '@/lib/delivery/schedule';
import { greeting } from '@/lib/utils';
import FarmerHome from './components/FarmerHome';

export const metadata: Metadata = { title: 'Today' };

const FARMER_ID = 'f_1'; // the demo farmer behind the signed-in farmer account

/** Today: the verification tracker until the farm is verified, then this week's requests and drop-off. */
export default async function FarmerTodayPage() {
  const user = await getSession();
  const farmer = farmerById(FARMER_ID)!;
  return (
    <FarmerHome
      userId={user.id}
      farmer={{ name: farmer.name, verified: farmer.verified, location: farmer.location }}
      // Worked out once on the server so the page and the browser agree on times
      week={farmerWeek()}
      greeting={greeting()}
      clusterPoint={farmerClusterPoint}
    />
  );
}
