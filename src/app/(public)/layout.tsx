import Footer from './components/Footer';
import Navbar from './components/Navbar';

/** Public website — landing page and info pages, no login required. */
export default function PublicLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
