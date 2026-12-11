import type { Metadata } from 'next';
import { getSession, isBusiness } from '@/lib/auth/session';
import { produceCategories } from '@/lib/data/mock.data';
import { firstParam } from '@/lib/utils';
import { HARVEST_DAYS, type HarvestDay } from '@/types/catalogue.types';
import AppPageHeader from '@/components/AppPageHeader';
import ProduceBrowser from './components/ProduceBrowser';
import { GRADES, SORTS, type Grade, type SortKey } from './components/sorts';

export const metadata: Metadata = { title: 'Shop' };

export default async function BrowsePage({ searchParams }: PageProps<'/buyer/browse'>) {
  const [sp, user] = await Promise.all([searchParams, getSession()]);
  const business = isBusiness(user);
  const category = firstParam(sp.category);
  const harvest = firstParam(sp.harvest);
  const grade = firstParam(sp.grade);
  const sort = firstParam(sp.sort);

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title={business ? 'Shop for your kitchen' : "This week's harvest"}
        subtitle={
          business
            ? 'Picked to order by named farms. Add to this week’s order before the cut-off.'
            : 'From named farms near Lagos, picked for your delivery day.'
        }
      />
      <ProduceBrowser
        business={business}
        initial={{
          q: firstParam(sp.q),
          category: (produceCategories as readonly string[]).includes(category) ? category : 'all',
          harvest: (HARVEST_DAYS as readonly string[]).includes(harvest)
            ? (harvest as HarvestDay)
            : 'all',
          grade: (GRADES as readonly string[]).includes(grade) ? (grade as Grade) : 'all',
          sort: sort in SORTS ? (sort as SortKey) : 'default',
          page: Math.max(1, Number.parseInt(firstParam(sp.page), 10) || 1),
        }}
      />
    </div>
  );
}
