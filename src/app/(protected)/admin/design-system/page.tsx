import { notFound } from 'next/navigation';
import DesignSystemView from './components/DesignSystemView';

export const metadata = { title: 'Design system' };

/**
 * DEVELOPMENT-ONLY page: shows every colour token and App* component on one screen
 * so developers, designers and QA can check them against the Figma.
 * Returns 404 in production builds — users never see it.
 */
export default function DesignSystemPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <DesignSystemView />;
}
