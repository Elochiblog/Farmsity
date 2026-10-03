import AppFooter from '@/components/AppFooter';
import AppHeader from '@/components/AppHeader';

/** Public website — landing page and info pages, no login required. */
export default function PublicLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  );
}
