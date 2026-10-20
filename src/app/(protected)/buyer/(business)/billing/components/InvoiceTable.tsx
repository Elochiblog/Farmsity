import Link from 'next/link';
import { Download } from 'lucide-react';
import AppPill from '@/components/AppPill';
import { invoiceTotal, type Invoice } from '@/lib/data/mock.data';
import { formatDate, formatNaira } from '@/lib/utils';

const hrefFor = (inv: Invoice) => `/buyer/billing/invoices/${inv.id}`;

function Status({ status }: { status: Invoice['status'] }) {
  return status === 'paid' ? (
    <AppPill tone="success" caps>
      Paid
    </AppPill>
  ) : (
    <AppPill tone="warning" caps>
      Unpaid
    </AppPill>
  );
}

function PdfLink({ inv }: { inv: Invoice }) {
  return (
    <Link
      href={hrefFor(inv)}
      aria-label={`Open invoice ${inv.id} as PDF`}
      className="b2-b inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-primary transition-colors hover:bg-primary-light"
    >
      <Download className="size-4" aria-hidden />
      PDF
    </Link>
  );
}

/** Invoice history: table from `md`, stacked rows on phones. */
export default function InvoiceTable({ invoices }: { invoices: readonly Invoice[] }) {
  return (
    <>
      <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs md:hidden">
        {invoices.map((inv) => (
          <li key={inv.id} className="flex items-center gap-3 px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="num b2-b text-text">{inv.id}</p>
              <p className="f1-r text-ts">Due {formatDate(inv.dueAt)}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="num b2-b text-text">{formatNaira(invoiceTotal(inv))}</span>
              <Status status={inv.status} />
            </div>
            <PdfLink inv={inv} />
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-card border bg-surface shadow-xs md:block">
        <table className="w-full text-left">
          <caption className="sr-only">Invoice history</caption>
          <thead className="border-b bg-muted/50">
            <tr className="f1-b tracking-wide text-ts uppercase">
              <th scope="col" className="px-5 py-3 font-bold">
                Invoice
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Issued
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Due
              </th>
              <th scope="col" className="px-5 py-3 text-right font-bold">
                Amount
              </th>
              <th scope="col" className="px-5 py-3 font-bold">
                Status
              </th>
              <th scope="col" className="px-5 py-3">
                <span className="sr-only">Download</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {invoices.map((inv) => (
              <tr key={inv.id} className="b2-r transition-colors hover:bg-muted/40">
                <th scope="row" className="num b2-b px-5 py-3.5 text-text">
                  {inv.id}
                </th>
                <td className="px-5 py-3.5 text-ts">{formatDate(inv.issuedAt)}</td>
                <td className="px-5 py-3.5 text-ts">{formatDate(inv.dueAt)}</td>
                <td className="num b2-b px-5 py-3.5 text-right text-text">
                  {formatNaira(invoiceTotal(inv))}
                </td>
                <td className="px-5 py-3.5">
                  <Status status={inv.status} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <PdfLink inv={inv} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
