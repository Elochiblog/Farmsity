'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, Copy, Share2 } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppSocialLinks from '@/components/AppSocialLinks';
import type { JoinWaitlistResult } from '@/lib/api/waitlist.api';
import type { WaitlistRole } from '@/lib/validations/waitlist.schema';
import { joinedCopy } from '../data/waitlist.data';

const SHARE_TEXT =
  "I just joined the Farmsity waitlist. They're building a way for Lagos kitchens to buy food from farms they know by name. Join me:";

/** "You're on the list" + the person's share link (WhatsApp first: it's how Lagos shares). */
export default function WaitlistJoined({
  alreadyJoined,
  referralCode,
  firstName,
  role,
  area,
}: JoinWaitlistResult & { firstName: string; role: WaitlistRole; area: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  // Only ever rendered in the browser, after the form is sent, so `window` is there
  const canShare = typeof navigator.share === 'function';
  const url = new URL('/waitlist', window.location.origin);
  if (referralCode) url.searchParams.set('ref', referralCode);
  const link = url.toString();

  useEffect(() => heading.current?.focus(), []);

  const text = `${SHARE_TEXT} ${link}`;
  const shareLinks = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(text)}` },
    {
      label: 'X',
      href: `https://x.com/intent/post?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(link)}`,
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked (old browser / permissions): the link is on screen to copy by hand
    }
  };

  return (
    <div className="animate-in space-y-6 text-center duration-500 fade-in" aria-live="polite">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary-light">
        <CircleCheck className="size-8 text-primary" aria-hidden />
      </span>
      <div className="space-y-2">
        <h2 ref={heading} tabIndex={-1} className="h4-b text-text outline-none">
          {alreadyJoined ? "You're already on the list" : `You're on the list, ${firstName}!`}
        </h2>
        <p className="b2-r text-ts sm:text-base">
          {alreadyJoined
            ? "That email is already on our waitlist, so there's nothing more to do. We'll be in touch before launch."
            : joinedCopy[role](area)}
        </p>
      </div>

      <div className="space-y-3 rounded-card bg-cream/60 p-4 sm:p-5">
        <p className="b2-b text-text">
          {alreadyJoined
            ? 'Know someone who would love this?'
            : 'Help us reach your area sooner: share Farmsity'}
        </p>
        <div className="flex items-center gap-2 rounded-input-radius border bg-surface p-1.5 pl-3.5">
          <span className="f1-r min-w-0 flex-1 truncate text-left text-ts">{link}</span>
          <AppButton
            size="sm"
            variant="secondary"
            onClick={copy}
            startIcon={copied ? <Check /> : <Copy />}
            aria-label={copied ? 'Link copied' : 'Copy link'}
          >
            {copied ? 'Copied' : 'Copy'}
          </AppButton>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {canShare && (
            <AppButton
              size="sm"
              startIcon={<Share2 />}
              onClick={() =>
                navigator.share({ title: 'Farmsity', text: SHARE_TEXT, url: link }).catch(() => {
                  // Closing the share sheet rejects: nothing to do
                })
              }
            >
              Share
            </AppButton>
          )}
          {shareLinks.map((s) => (
            <AppButton
              key={s.label}
              size="sm"
              variant="outline"
              href={s.href}
              target="_blank"
              aria-label={`Share on ${s.label} (opens in a new tab)`}
            >
              {s.label}
            </AppButton>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <p className="b2-r text-ts">Follow along while we get ready</p>
        <AppSocialLinks tone="default" className="justify-center" />
      </div>
    </div>
  );
}
