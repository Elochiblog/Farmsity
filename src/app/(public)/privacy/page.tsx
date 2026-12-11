import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config/site.config';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary={`What ${siteConfig.name} collects (your phone number, delivery addresses and orders), why we need it, who we share it with (farmers, riders and payment providers) and how to ask us to delete it.`}
    />
  );
}
