import type { Metadata } from 'next';
import AppPageHeader from '@/components/AppPageHeader';
import { produceCategories } from '@/lib/data/mock.data';
import ProduceBrowser from './components/ProduceBrowser';
import { SORTS, type SortKey } from './components/sorts';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = { title: 'Browse Produce' };

export default async function BrowsePage({ searchParams }: PageProps<'/buyer/browse'>) {
  const sp = await searchParams;
  const category = firstParam(sp.category);
  const sort = firstParam(sp.sort);

  return (
    <div className="space-y-6">
      <AppPageHeader
        title="Browse Produce"
        badge={
          <p className="b1-r text-ts">
            Farm-direct from verified smallholder farmers. All harvested to order.
          </p>
        }
      />
      <ProduceBrowser
        initial={{
          q: firstParam(sp.q),
          category: (produceCategories as readonly string[]).includes(category) ? category : 'all',
          sort: sort in SORTS ? (sort as SortKey) : 'default',
          page: Math.max(1, Number.parseInt(firstParam(sp.page), 10) || 1),
        }}
      />
    </div>
  );
}
