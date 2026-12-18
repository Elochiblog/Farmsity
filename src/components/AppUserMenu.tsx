'use client';

import { useState } from 'react';
import { ChevronDown, LogOut } from 'lucide-react';
import AppActionMenu from '@/components/AppActionMenu';
import AppLogoutDialog from '@/components/AppLogoutDialog';
import { planLabel } from '@/lib/business/plans';
import type { NavItem } from '@/lib/config/nav.config';
import { fullName, useProfileEdit } from '@/lib/profile/useProfileEdits';
import { cn, initials } from '@/lib/utils';

export interface AppUserMenuProps {
  /** `nameFromProfile`: the label is the person's name, so profile edits / sign-up replace it live */
  user: { id: string; name: string; subtitle?: string; nameFromProfile?: boolean };
  links: NavItem[];
  className?: string;
}

/** Top-bar avatar (name beside it from `md`) → action menu with account links and Log out. */
export default function AppUserMenu({ user: account, links, className }: AppUserMenuProps) {
  const [confirmingLogout, setConfirmingLogout] = useState(false);
  const edit = useProfileEdit(account.id);
  // Person accounts show the edited name + location; business accounts show business name + plan.
  const user = {
    ...account,
    name: account.nameFromProfile
      ? (edit && fullName(edit)) || account.name
      : edit?.businessName || account.name,
    subtitle:
      (account.nameFromProfile ? edit?.location : edit?.plan && planLabel(edit.plan)) ||
      account.subtitle,
  };

  return (
    <>
      <AppActionMenu
        label="Account"
        trigger={
          <button
            type="button"
            aria-label={`Account menu for ${user.name}`}
            className={cn(
              'group flex cursor-pointer items-center gap-2.5 rounded-full p-1 transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30 data-[state=open]:bg-muted',
              'md:pr-3',
              className,
            )}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              {initials(user.name)}
            </span>
            <span className={'hidden min-w-0 text-left md:block'}>
              <span className="b2-b block max-w-40 truncate text-text">{user.name}</span>
              {user.subtitle && (
                <span className="f1-r block max-w-40 truncate text-ts">{user.subtitle}</span>
              )}
            </span>
            <ChevronDown
              className={cn(
                'hidden size-4 text-ts transition-transform group-data-[state=open]:rotate-180',
                'md:block',
              )}
              aria-hidden
            />
          </button>
        }
        groups={[
          links.map((l) => ({
            label: l.title,
            href: l.href,
            icon: l.icon,
            description: l.description,
          })),
          [
            {
              label: 'Log out',
              icon: LogOut,
              variant: 'destructive',
              // Let the menu finish closing (and hand focus back) before the dialog takes focus
              onSelect: () => setTimeout(() => setConfirmingLogout(true), 0),
            },
          ],
        ]}
      />
      <AppLogoutDialog open={confirmingLogout} onOpenChange={setConfirmingLogout} />
    </>
  );
}
