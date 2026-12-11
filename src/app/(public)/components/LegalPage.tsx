import { Mail, MessageCircle } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { siteConfig, whatsappUrl } from '@/lib/config/site.config';

/**
 * Terms and Privacy until the reviewed legal text is ready.
 * TODO before launch: replace the body with the final policy from legal.
 */
export default function LegalPage({ title, summary }: { title: string; summary: string }) {
  const { support } = siteConfig;
  return (
    <section className="container-site py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="h2-b text-balance text-text">{title}</h1>
        <p className="b1-r text-pretty text-ts">{summary}</p>
        <div className="space-y-4 rounded-card border bg-cream/60 p-5 sm:p-6">
          <p className="b1-r text-text">
            We are finalising the full {title.toLowerCase()} with our legal team. Until it is
            published, write to us with any question and we will reply within one working day.
          </p>
          <div className="flex flex-wrap gap-2">
            <AppButton href={`mailto:${support.email}`} variant="outline" startIcon={<Mail />}>
              {support.email}
            </AppButton>
            <AppButton
              href={whatsappUrl}
              target="_blank"
              variant="outline"
              startIcon={<MessageCircle />}
            >
              WhatsApp us
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
