import { siteConfig } from '@/lib/config/site.config';

export interface LegalSection {
  title: string;
  /** Paragraphs, shown before the list */
  body?: string[];
  items?: string[];
}

/** Privacy and Terms: a title, a short summary, then plain sections. */
export default function LegalPage({
  title,
  updated,
  summary,
  sections,
}: {
  title: string;
  /** "19 December 2026" */
  updated: string;
  summary: string;
  sections: LegalSection[];
}) {
  const { email } = siteConfig.support;
  return (
    <article className="container-site py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl">
        <h1 className="h2-b text-balance text-text">{title}</h1>
        <p className="b2-r mt-3 text-ts">Last updated {updated}</p>
        <p className="b1-r mt-6 text-pretty text-text">{summary}</p>
        {sections.map((s) => (
          <section key={s.title} className="mt-9">
            <h2 className="h5-b text-text">{s.title}</h2>
            {s.body?.map((p) => (
              <p key={p} className="b1-r mt-3 text-pretty text-ts">
                {p}
              </p>
            ))}
            {s.items && (
              <ul className="b1-r mt-3 list-disc space-y-2 pl-5 text-ts marker:text-primary">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="b1-r mt-9 rounded-card border bg-cream/60 p-5 text-text">
          Questions? Write to{' '}
          <a
            href={`mailto:${email}`}
            className="font-medium text-primary underline underline-offset-2"
          >
            {email}
          </a>
          .
        </p>
      </div>
    </article>
  );
}
