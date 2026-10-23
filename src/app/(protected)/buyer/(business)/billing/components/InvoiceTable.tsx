import Link from 'next/link';
import { Download } from 'lucide-react';
import AppList from '@/components/AppList';
import AppPagination from '@/components/AppPagination';
import AppPill from '@/components/AppPill';
import AppTable from '@/components/AppTable';
import { PAGE_SIZES } from '@/lib/constants';
import { invoiceTotal, type Invoice } from '@/lib/data/mock.data';
import { usePagedList } from '@/lib/hooks/usePagedList';
import { formatDate, formatNaira, pageSummary } from '@/lib/utils';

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

/** Invoice history: table from `md`, stacked rows on phones, a year (12) per page. */
export default function InvoiceTable({
  invoices,
  anchor,
}: {
  invoices: readonly Invoice[];
  /** Section id the page links scroll back to */
  anchor?: string;
}) {
  const paged = usePagedList(invoices, PAGE_SIZES.invoices, { anchor });
  return (
    <div className="space-y-4">
      <p className="f1-r text-ts" aria-live="polite">
        {pageSummary(paged, ['invoice', 'invoices'])}
      </p>
      <AppTable
        caption="Invoice history"
        rows={paged.items}
        rowKey={(inv) => inv.id}
        cards={
          <AppList>
            {paged.items.map((inv) => (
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
          </AppList>
        }
        columns={[
          { header: 'Invoice', className: 'num b2-b text-text', cell: (inv) => inv.id },
          { header: 'Issued', className: 'text-ts', cell: (inv) => formatDate(inv.issuedAt) },
          { header: 'Due', className: 'text-ts', cell: (inv) => formatDate(inv.dueAt) },
          {
            header: 'Amount',
            align: 'end',
            className: 'num b2-b text-text',
            cell: (inv) => formatNaira(invoiceTotal(inv)),
          },
          { header: 'Status', cell: (inv) => <Status status={inv.status} /> },
          {
            header: 'Download',
            hideHeader: true,
            align: 'end',
            cell: (inv) => <PdfLink inv={inv} />,
          },
        ]}
      />
      <AppPagination page={paged.page} pageCount={paged.pageCount} hrefFor={paged.hrefFor} />
    </div>
  );
}
