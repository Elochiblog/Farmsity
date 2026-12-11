import AppPageHeader, { type AppPageHeaderProps } from '@/components/AppPageHeader';
import FarmerBell from './FarmerBell';

/** Farmer pages: the shared page header with the alerts bell on the right from `lg`. */
export default function FarmerPageHeader({
  bell = true,
  ...props
}: Omit<AppPageHeaderProps, 'actions' | 'actionsClassName'> & { bell?: boolean }) {
  return (
    <AppPageHeader
      {...props}
      actions={bell ? <FarmerBell /> : undefined}
      actionsClassName="hidden lg:flex"
    />
  );
}
