import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppLogo from '@/components/AppLogo';
import AppPill from '@/components/AppPill';
import AppProfileName from '@/components/AppProfileName';
import { getSession } from '@/lib/auth/session';
import { siteConfig } from '@/lib/config/site.config';
import { invoiceById, invoiceTotal } from '@/lib/data/mock.data';
import { cn, formatDate, formatNaira } from '@/lib/utils';
import PrintButton from './components/PrintButton';

export async function generateMetadata({
  params,
}: PageProps<'/buyer/billing/invoices/[invoiceId]'>): Promise<Metadata> {
  return { title: `Invoice ${(await params).invoiceId}` };
}

/** Printable invoice ("Download PDF" = print → Save as PDF). The app chrome is hidden in print. */
export default async function InvoicePage({
  params,
}: PageProps<'/buyer/billing/invoices/[invoiceId]'>) {
  const inv = invoiceById((await params).invoiceId);
  if (!inv) notFound();
  const user = await getSession();
  const total = invoiceTotal(inv);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <AppButton variant="ghost" href="/buyer/billing" startIcon={<ArrowLeft />}>
          Back to Billing
        </AppButton>
        <PrintButton />
      </div>

      <article className="mx-auto max-w-3xl rounded-card border bg-surface p-5 shadow-xs sm:p-8 print:max-w-none print:border-0 print:p-0 print:shadow-none">
        <header className="flex flex-col gap-5 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <AppLogo href={null} />
            <p className="f1-r text-ts">
              {siteConfig.support.email} · {siteConfig.support.whatsapp}
            </p>
          </div>
          <div className="sm:text-right">
            <h1 className="h4-b text-text">Invoice</h1>
            <p className="num b2-b text-ts">{inv.id}</p>
            <AppPill tone={inv.status === 'paid' ? 'success' : 'warning'} caps className="mt-2">
              {inv.status === 'paid' ? 'Paid' : 'Unpaid'}
            </AppPill>
          </div>
        </header>

        <dl className="grid gap-4 border-b py-6 sm:grid-cols-3">
          <div>
            <dt className="f1-b tracking-wide text-ts uppercase">Billed to</dt>
            <dd className="b2-b mt-1 text-text">
              <AppProfileName userId={user.id} fallback={user.businessName ?? user.name} business />
            </dd>
          </div>
          <div>
            <dt className="f1-b tracking-wide text-ts uppercase">Issued</dt>
            <dd className="b2-r mt-1 text-text">{formatDate(inv.issuedAt)}</dd>
          </div>
          <div>
            <dt className="f1-b tracking-wide text-ts uppercase">Due</dt>
            <dd className="b2-r mt-1 text-text">{formatDate(inv.dueAt)} (Net-30)</dd>
          </div>
        </dl>

        <table className="mt-6 w-full text-left">
          <caption className="sr-only">Invoice lines</caption>
          <thead>
            <tr className="f1-b border-b tracking-wide text-ts uppercase">
              <th scope="col" className="pb-2 font-bold">
                Description
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {inv.lines.map((l) => (
              <tr key={l.label} className="b2-r">
                <td className="py-3 pr-4 text-text">{l.label}</td>
                <td
                  className={cn(
                    'num py-3 text-right whitespace-nowrap',
                    l.amountKobo < 0 ? 'text-primary' : 'text-text',
                  )}
                >
                  {l.amountKobo < 0 ? `−${formatNaira(-l.amountKobo)}` : formatNaira(l.amountKobo)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2">
              <th scope="row" className="b1-b pt-4 text-text">
                Total
              </th>
              <td className="num h5-b pt-4 text-right text-primary">{formatNaira(total)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="f1-r mt-8 text-ts">
          {inv.status === 'paid'
            ? 'Paid by direct debit. Thank you.'
            : `Collected by direct debit on ${formatDate(inv.dueAt)}. Questions? Contact ${siteConfig.support.email}.`}
        </p>
      </article>
    </div>
  );
}
