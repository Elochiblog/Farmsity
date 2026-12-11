import type { Metadata } from 'next';
import { Info } from 'lucide-react';
import AppList from '@/components/AppList';
import AppNote from '@/components/AppNote';
import AppPageHeader from '@/components/AppPageHeader';
import AppStockIndicator from '@/components/AppStockIndicator';
import AppTable from '@/components/AppTable';
import { HARVEST_LONG, farmLabel, produceTitle } from '@/lib/catalogue/produce';
import { farmerById, produceCategories, products } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';

export const metadata: Metadata = { title: 'Catalogue' };

const tile = 'rounded-card border bg-white p-4 sm:p-5';

/**
 * Ops view of everything buyers can order this week: produce, farm, grade, harvest day, price
 * and stock. Farmers set price and stock themselves (My produce); prices hold Monday to Sunday.
 */
export default function CataloguePage() {
  const rows = products.map((p) => ({ ...p, farm: farmLabel(farmerById(p.farmerId)) }));
  const farms = new Set(products.map((p) => p.farmerId)).size;
  const tiles = [
    { label: 'Produce listed', value: products.length, hint: 'Across the week' },
    { label: 'Categories', value: produceCategories.length, hint: 'Shown as Shop filters' },
    { label: 'Farms selling', value: farms, hint: 'Verified farmers only' },
    {
      label: 'Low or out of stock',
      value: products.filter((p) => p.stock !== 'in_stock').length,
      hint: 'Farmers update stock daily',
    },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <AppPageHeader
        title="Catalogue"
        subtitle="What buyers can order this week, priced by the farms Monday to Sunday"
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className={tile}>
            <p className="b2-r text-ts sm:text-base">{t.label}</p>
            <p className="num mt-1.5 text-2xl leading-tight font-bold text-text sm:text-3xl">
              {t.value}
            </p>
            <p className="f1-r mt-1.5 text-ts sm:text-sm">{t.hint}</p>
          </div>
        ))}
      </div>

      <AppNote tone="cream" icon={Info}>
        Farmers set their own price and stock under My produce. Service fee, VAT and delivery are
        set on Fees &amp; pricing.
      </AppNote>

      <AppTable
        caption="Produce in the catalogue"
        rows={rows}
        rowKey={(r) => r.id}
        stackBelow="lg"
        cards={
          <AppList>
            {rows.map((r) => (
              <li key={r.id} className="space-y-1.5 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="b2-b text-text">{produceTitle(r)}</p>
                  <p className="num b2-b shrink-0 text-text">
                    {formatNaira(r.priceKobo)}
                    <span className="f1-r text-ts"> / {r.unit}</span>
                  </p>
                </div>
                <p className="f1-r text-ts">
                  {r.farm} · {r.category}
                  {r.grade && ` · Grade ${r.grade}`}
                </p>
                <AppStockIndicator status={r.stock} />
              </li>
            ))}
          </AppList>
        }
        columns={[
          {
            header: 'Produce',
            cell: (r) => (
              <>
                <p className="b2-b text-text">{produceTitle(r)}</p>
                <p className="f1-r text-ts">{r.category}</p>
              </>
            ),
          },
          { header: 'Farm', className: 'text-text', cell: (r) => r.farm },
          { header: 'Grade', className: 'text-text', cell: (r) => r.grade ?? '—' },
          {
            header: 'Harvest',
            className: 'whitespace-nowrap text-text',
            cell: (r) => (r.harvestDay ? HARVEST_LONG[r.harvestDay] : '—'),
          },
          {
            header: 'Price',
            align: 'end',
            className: 'num whitespace-nowrap text-text',
            cell: (r) => (
              <>
                {formatNaira(r.priceKobo)}
                <span className="f1-r text-ts"> / {r.unit}</span>
              </>
            ),
          },
          { header: 'Stock', cell: (r) => <AppStockIndicator status={r.stock} /> },
        ]}
      />
    </div>
  );
}
