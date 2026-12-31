import type { Metadata } from 'next';
import FarmerDirectory, { FARM_FILTERS, type FarmFilter } from './components/FarmerDirectory';
import FarmersHero from './components/FarmersHero';
import JoinFarmersBand from './components/JoinFarmersBand';

export const metadata: Metadata = {
  title: 'Meet the farms',
  description:
    'The crop, poultry, egg and fish farms our team visits before they can sell on Farmsity.',
};

/** The farms: composed from section components in ./components. */
export default async function Page({ searchParams }: PageProps<'/farmers'>) {
  const { page, type } = await searchParams;
  const filter = (FARM_FILTERS.find((f) => f.value === type)?.value ?? 'all') as FarmFilter;
  return (
    <>
      <FarmersHero />
      <FarmerDirectory page={Number(page) || 1} filter={filter} />
      <JoinFarmersBand />
    </>
  );
}
