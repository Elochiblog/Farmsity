import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config/site.config';
import LegalPage, { type LegalSection } from '../components/LegalPage';

const { name, support, launchCity } = siteConfig;

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: `What ${name} collects when you join the waitlist, why, and how to have it deleted.`,
  alternates: { canonical: '/privacy' },
};

/**
 * Covers the pre-launch waitlist only. Keep it true to what the API stores (farmsity-api
 * WaitlistEntry) and update it before orders, payments or farmer accounts open.
 * TODO: add the registered company name and address once the company is registered.
 */
const sections: LegalSection[] = [
  {
    title: 'Who we are',
    body: [
      `${name} is being built in ${launchCity}, Nigeria. We decide how the details you give us are used, and we handle them under the Nigeria Data Protection Act 2023.`,
    ],
  },
  {
    title: 'What we collect',
    items: [
      'What you type in the waitlist form: your first name, email, area, and whether you are joining for a home, a food business or a farm.',
      'Your business name, if you join for a food business.',
      'Your phone number, if you give it, and whether you want updates on WhatsApp.',
      'How you found us: the campaign link you followed, or the friend whose invite link you used.',
      'Your IP address (the number that identifies your internet connection), used to run the site and stop misuse of the form.',
    ],
  },
  {
    title: 'Why we use it',
    items: [
      'To send you a welcome email and tell you when we open.',
      'To contact restaurants about what they buy, and farmers about a farm visit.',
      'To decide which areas to open first.',
      'To keep the waitlist safe from spam and misuse.',
    ],
    body: [
      'We use your details because you asked to join the waitlist. We message you on WhatsApp only if you tick the box. You can change your mind at any time.',
    ],
  },
  {
    title: 'Who we share it with',
    body: [
      'We never sell your details. Only our team, and the companies that run our website, database and email for us, handle them: Cloudflare (website), Render (our server), Neon (database) and Resend (email).',
      'These companies store or process information outside Nigeria, including in Europe and the United States.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep your waitlist details until you ask us to delete them, or until the waitlist closes and we no longer need them.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      `You can ask to see, correct or delete your details, or ask us to stop contacting you. Write to ${support.email} from the email address you joined with.`,
      'If you are not happy with how we handle your details, you can complain to the Nigeria Data Protection Commission.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: [
      'This policy covers the waitlist. We will update it before we take orders or open accounts, and change the date at the top.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="19 December 2026"
      summary="When you join our waitlist, you trust us with your details. This page says what we collect, why, who handles it and how to have it deleted."
      sections={sections}
    />
  );
}
