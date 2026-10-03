/** Bordered list container for <AppOrderRow> items. */
export default function AppOrderList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="divide-y overflow-hidden rounded-card border bg-surface shadow-xs">
      {children}
    </ul>
  );
}
