import AppIconTile from '@/components/AppIconTile';
import { valueProps } from '@/app/(waitlist)/waitlist/data/waitlist.data';

/**
 * The strip under the slider: know your farm, plan your week, see the full price. Same words as the
 * waitlist (written as plans until launch), so the two pages never disagree.
 */
export default function ValuePropsSection() {
  return (
    <section className="border-b bg-surface">
      <ul className="container-site grid divide-y py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-0">
        {valueProps.map((v) => (
          <li key={v.title} className="flex gap-4 py-5 sm:px-5 sm:py-7 sm:first:pl-0 lg:px-8">
            <AppIconTile icon={v.icon} size="sm" className="shrink-0" />
            <div>
              <h2 className="b1-b text-text">{v.title}</h2>
              <p className="b2-r mt-1 text-ts">{v.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
