'use client';

import { Download } from 'lucide-react';
import AppButton from '@/components/AppButton';

/** Opens the browser's print dialog — "Save as PDF" gives the invoice PDF. */
export default function PrintButton() {
  return (
    <AppButton startIcon={<Download />} onClick={() => window.print()}>
      Download PDF
    </AppButton>
  );
}
