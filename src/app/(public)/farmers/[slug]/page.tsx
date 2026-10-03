import { notFound } from 'next/navigation';
import AppFarmerCard from '@/components/AppFarmerCard';
import SectionWrapper from '@/components/SectionWrapper';
import { farmers } from '@/lib/data/mock.data';

export function generateStaticParams() {
  return farmers.map((f) => ({ slug: f.slug }));
}

export default async function FarmerProfilePage({ params }: PageProps<'/farmers/[slug]'>) {
  const { slug } = await params;
  const farmer = farmers.find((f) => f.slug === slug);
  if (!farmer) notFound();
  return (
    <SectionWrapper spacing="md" className="max-w-3xl">
      <AppFarmerCard farmer={farmer} />
    </SectionWrapper>
  );
}
