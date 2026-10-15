import type { Metadata } from 'next';
import FarmerDirectory from './components/FarmerDirectory';
import FarmersHero from './components/FarmersHero';
import JoinFarmersBand from './components/JoinFarmersBand';

export const metadata: Metadata = {
  title: 'Meet Our Farmers',
  description:
    'Meet the verified Nigerian smallholder farmers behind every tomato, pepper and plantain delivered by Farmsity.',
};

/** Our Farmers — composed from section components in ./components. */
export default async function Page({ searchParams }: PageProps<'/farmers'>) {
  const { page } = await searchParams;
  return (
    <>
      <FarmersHero />
      <FarmerDirectory page={Number(page) || 1} />
      <JoinFarmersBand />
    </>
  );
}
