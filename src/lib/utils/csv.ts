/** One CSV column: its header and how to read the value from a row. */
export type CsvColumn<T> = [
  header: string,
  read: (row: T) => string | number | boolean | undefined,
];

// Quote every cell; a leading = + - @ is neutralised so spreadsheets never run it as a formula
const cell = (v: unknown) => {
  const s = v === undefined ? '' : String(v);
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

/** The rows as CSV text (with a BOM so Excel reads ₦ and accents correctly). */
export function toCsv<T>(rows: readonly T[], cols: readonly CsvColumn<T>[]) {
  const lines = [cols.map(([h]) => cell(h)), ...rows.map((r) => cols.map(([, f]) => cell(f(r))))];
  return `\uFEFF${lines.map((l) => l.join(',')).join('\r\n')}`;
}

/** Downloads the rows as `farmsity-<name>-YYYY-MM-DD.csv`. Browser only. */
export function downloadCsv<T>(name: string, rows: readonly T[], cols: readonly CsvColumn<T>[]) {
  const url = URL.createObjectURL(
    new Blob([toCsv(rows, cols)], { type: 'text/csv;charset=utf-8' }),
  );
  const a = Object.assign(document.createElement('a'), {
    href: url,
    download: `farmsity-${name}-${new Date().toISOString().slice(0, 10)}.csv`,
  });
  a.click();
  URL.revokeObjectURL(url);
}
