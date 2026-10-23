'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { UserPlus } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPageHeader from '@/components/AppPageHeader';
import AppSectionHeader from '@/components/AppSectionHeader';
import { useToast } from '@/components/ToastProvider';
import { mockLatency } from '@/lib/api/mockLatency';
import { useApplicants, useApplicantsStore } from '@/lib/admin/useApplicants';
import { siteConfig } from '@/lib/config/site.config';
import ApplicantPipeline from './ApplicantPipeline';
import ApplicationForm from './ApplicationForm';

const FORM_ID = 'new-application';

/** Page header + "Add Applicant" form + Applicant Pipeline. */
export default function FarmerOnboarding({ startOpen = false }: { startOpen?: boolean }) {
  const applicants = useApplicants();
  const add = useApplicantsStore((s) => s.add);
  const { showSuccess } = useToast();
  const [formOpen, setFormOpen] = useState(startOpen);
  const addButton = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const closeForm = () => {
    setFormOpen(false);
    addButton.current?.focus();
    // Drop the dashboard's ?new=1 so paging links and reloads don't reopen the form
    if (searchParams.has('new')) {
      const next = new URLSearchParams(searchParams);
      next.delete('new');
      router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
    }
  };

  return (
    <div className="space-y-8">
      <AppPageHeader
        title="Farmer Onboarding"
        badge={
          <p className="b2-r text-ts">
            Review applicants, schedule field visits, and issue {siteConfig.verifiedLabel} badges.
          </p>
        }
        actions={
          <AppButton
            ref={addButton}
            startIcon={<UserPlus />}
            aria-expanded={formOpen}
            aria-controls={FORM_ID}
            onClick={() =>
              // Opening focuses the first field (which scrolls to it); already open → just scroll back
              formOpen
                ? document.getElementById(FORM_ID)?.scrollIntoView({ behavior: 'smooth' })
                : setFormOpen(true)
            }
          >
            Add Applicant
          </AppButton>
        }
      />

      {formOpen && (
        <ApplicationForm
          id={FORM_ID}
          onCancel={closeForm}
          onSubmit={async (v) => {
            // TODO(Phase 4): POST /admin/applicants
            await mockLatency();
            add({
              name: v.fullName,
              location: v.location,
              specialty: v.specialty,
              phone: v.phone,
              yearsFarming: v.yearsFarming,
              acreage: v.acreage,
            });
            showSuccess('Added to the pipeline', `${v.fullName} is waiting for document review.`);
            closeForm();
          }}
        />
      )}

      <section id="applicants" className="scroll-mt-24 space-y-4">
        <AppSectionHeader title="Applicant Pipeline" />
        <ApplicantPipeline applicants={applicants} />
      </section>
    </div>
  );
}
