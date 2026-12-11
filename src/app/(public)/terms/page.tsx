import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config/site.config';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      summary={`The rules for ordering from ${siteConfig.name}, selling as a verified farmer, delivery, quality reports, credits and payouts.`}
    />
  );
}
