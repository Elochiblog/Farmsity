import type { Metadata } from 'next';
import AppFarmerCard from '@/components/AppFarmerCard';
import AppPagination from '@/components/AppPagination';
import AppSectionHeader from '@/components/AppSectionHeader';
import { PAGE_SIZES } from '@/lib/constants';
import { getFarmersPage } from '@/lib/data/mock.data';
import FarmerOnboarding from './components/FarmerOnboarding';

export const metadata: Metadata = { title: 'Farmer onboarding' };

/** Applicant pipeline (client) + the verified farmer roster (server, paginated by URL). */
export default async function FarmerOnboardingPage({ searchParams }: PageProps<'/admin/farmers'>) {
  const params = await searchParams;
  const verified = getFarmersPage(Number(params.page) || 1, PAGE_SIZES.verifiedFarmers);
  // Keep the applicant list's own page (?applicants=) while paging verified farmers
  const verifiedHref = (p: number) => {
    const next = new URLSearchParams();
    if (typeof params.applicants === 'string') next.set('applicants', params.applicants);
    if (p > 1) next.set('page', String(p));
    return `/admin/farmers${next.size ? `?${next}` : ''}#verified`;
  };

  return (
    <div className="space-y-10">
      {/* `?new=1` (dashboard "Onboard New") opens the application form straight away */}
      <FarmerOnboarding startOpen={params.new === '1'} />

      <section id="verified" className="scroll-mt-24 space-y-4">
        <AppSectionHeader title={`Verified Farmers (${verified.total})`} />
        <ul className="grid gap-3 sm:gap-4 lg:grid-cols-2">
          {verified.items.map((f) => (
            <li key={f.id}>
              <AppFarmerCard farmer={f} variant="tile" className="h-full" />
            </li>
          ))}
        </ul>
        <AppPagination
          page={verified.page}
          pageCount={verified.pageCount}
          hrefFor={verifiedHref}
          className="pt-2"
        />
      </section>
    </div>
  );
}
