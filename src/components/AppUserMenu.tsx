'use client';

import Link from 'next/link';
import { ChevronDown, Loader2, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useSignOut } from '@/lib/auth/useSignOut';
import type { NavItem } from '@/lib/config/nav.config';
import { fullName, useProfileEdit } from '@/lib/profile/useProfileEdits';
import { cn, initials } from '@/lib/utils';

export interface AppUserMenuProps {
  /** `nameFromProfile`: the label is the person's name, so Profile-page edits replace it live */
  user: { id: string; name: string; subtitle?: string; nameFromProfile?: boolean };
  links: NavItem[];
  className?: string;
}

/** Top-bar avatar → dropdown with account links and Log out. Shows the name beside the avatar from `md`. */
export default function AppUserMenu({ user: account, links, className }: AppUserMenuProps) {
  const { signOut, pending } = useSignOut();
  const edit = useProfileEdit(account.id);
  const user = {
    ...account,
    name: account.nameFromProfile && edit ? fullName(edit) || account.name : account.name,
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={cn(
          'group flex cursor-pointer items-center gap-2.5 rounded-full p-1 transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30 data-[state=open]:bg-muted md:pr-3',
          className,
        )}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          {initials(user.name)}
        </span>
        <span className="hidden min-w-0 text-left md:block">
          <span className="b2-b block max-w-40 truncate text-text">{user.name}</span>
          {user.subtitle && (
            <span className="f1-r block max-w-40 truncate text-ts">{user.subtitle}</span>
          )}
        </span>
        <ChevronDown
          className="hidden size-4 text-ts transition-transform group-data-[state=open]:rotate-180 md:block"
          aria-hidden
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="b2-b block truncate text-text">{user.name}</span>
          {user.subtitle && <span className="f1-r block truncate text-ts">{user.subtitle}</span>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {links.map((l) => (
          <DropdownMenuItem key={l.href} asChild className="cursor-pointer">
            <Link href={l.href}>
              <l.icon aria-hidden />
              {l.title}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={pending}
          onSelect={(e) => {
            e.preventDefault(); // keep the menu open to show the spinner
            signOut();
          }}
          className="cursor-pointer"
        >
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : <LogOut aria-hidden />}
          {pending ? 'Logging out…' : 'Log out'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
