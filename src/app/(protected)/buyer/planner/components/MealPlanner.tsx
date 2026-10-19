'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowRight, Loader2, Search, ShoppingBasket, Sparkles, X } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppPrice from '@/components/AppPrice';
import { useToast } from '@/components/ToastProvider';
import { Input } from '@/components/ui/input';
import { useBasket } from '@/lib/basket/useBasket';
import { farmerById, products } from '@/lib/data/mock.data';
import { generatePlan, plannerSuggestions, type Plan } from '@/lib/planner/mockPlanner';
import { siteConfig } from '@/lib/config/site.config';
import { formatNaira } from '@/lib/utils';

type Status = 'idle' | 'loading' | 'done' | 'no-match';

export default function MealPlanner() {
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [plan, setPlan] = useState<Plan | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();

  const run = (text: string) => {
    if (!text.trim()) {
      inputRef.current?.focus();
      return;
    }
    setStatus('loading');
    // Simulated latency — the real planner is an API call.
    window.setTimeout(() => {
      const result = generatePlan(text);
      setPlan(result);
      setStatus(result ? 'done' : 'no-match');
    }, 700);
  };

  const reset = () => {
    setPrompt('');
    setPlan(null);
    setStatus('idle');
    inputRef.current?.focus();
  };

  const lines = (plan?.items ?? []).flatMap((item) => {
    const product = item.productId ? products.find((p) => p.id === item.productId) : undefined;
    return product ? [{ item, product, farmer: farmerById(product.farmerId) }] : [];
  });
  const pantry = (plan?.items ?? []).filter((i) => !i.productId);
  const totalKobo = lines.reduce((sum, l) => sum + l.product.priceKobo * l.item.quantity, 0);

  const addAll = () => {
    lines.forEach((l) => add(l.product.id, l.item.quantity));
    showSuccess(
      `${lines.length} items added to basket`,
      `${formatNaira(totalKobo)} · ${plan?.dishes.join(', ')}`,
    );
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(prompt);
        }}
        className="rounded-card border bg-surface p-5 shadow-xs sm:p-6"
      >
        <label htmlFor="planner-prompt" className="b2-b block text-text">
          What are you cooking?
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Input
              ref={inputRef}
              id="planner-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Egusi and Jollof for 4…"
              autoComplete="off"
              className="h-12 pr-10"
            />
            {prompt && (
              <button
                type="button"
                onClick={reset}
                aria-label="Clear"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ts hover:bg-muted hover:text-text"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <AppButton
            type="submit"
            size="lg"
            loading={status === 'loading'}
            startIcon={<Sparkles />}
            className="shrink-0"
          >
            Generate
          </AppButton>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Suggestions">
          {plannerSuggestions.map((s) => (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => {
                  setPrompt(s.label);
                  run(s.label);
                }}
                className="b2-r inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1.5 text-text transition-colors hover:border-primary/30 hover:bg-primary-light focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none"
              >
                <span aria-hidden>{s.emoji}</span>
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </form>

      <div aria-live="polite">
        {status === 'idle' && (
          <EmptyState
            emoji="🌿"
            title="Enter a meal to get started"
            body="We'll match it to fresh produce from verified Lagos-area farms."
          />
        )}

        {status === 'loading' && (
          <div className="flex flex-col items-center gap-3 py-16 text-center text-ts">
            <Loader2 className="size-7 animate-spin text-primary" aria-hidden />
            <p className="b2-m">Matching your meal to fresh produce…</p>
          </div>
        )}

        {status === 'no-match' && (
          <EmptyState
            emoji="🤔"
            title="We couldn't match that meal yet"
            body="Try one of the suggestions above, or name a Nigerian dish like Jollof, Egusi or Efo Riro."
          />
        )}

        {status === 'done' && plan && (
          <section className="overflow-hidden rounded-card border bg-surface shadow-xs">
            <header className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="eyebrow text-primary">Your shopping list</p>
                <h2 className="h5-b mt-1 text-text">{plan.dishes.join(' + ')}</h2>
                <p className="f1-r mt-0.5 text-ts">
                  For {plan.servings} {plan.servings === 1 ? 'person' : 'people'} · {lines.length}{' '}
                  fresh items from verified farms
                </p>
              </div>
              <AppButton variant="ghost" size="sm" onClick={reset} className="self-start">
                Start over
              </AppButton>
            </header>

            {lines.length > 0 && (
              <ul className="divide-y">
                {lines.map(({ item, product, farmer }) => (
                  <li
                    key={product.id}
                    className="flex items-center gap-3 px-5 py-3.5 sm:gap-4 sm:px-6"
                  >
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-primary-light">
                      {product.image && (
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="b2-b truncate text-text">{item.name}</p>
                      <p className="f1-r truncate text-ts">
                        <span className="num">{item.quantity}</span> {product.unit}
                        {farmer && ` · ${farmer.name}`}
                      </p>
                    </div>
                    <AppPrice kobo={product.priceKobo * item.quantity} />
                  </li>
                ))}
              </ul>
            )}

            {pantry.length > 0 && (
              <div className="border-t bg-muted/60 px-5 py-4 sm:px-6">
                <p className="f1-b tracking-wide text-ts uppercase">Not on {siteConfig.name} yet</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {pantry.map((i) => (
                    <li
                      key={i.name}
                      className="f1-m rounded-full border bg-white px-2.5 py-1 text-ts"
                    >
                      {i.name}
                      {i.note && (
                        <span className="text-ts/70">
                          {' '}
                          · {i.note}
                          {i.quantity > 1 && ` × ${i.quantity}`}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <footer className="flex flex-col gap-3 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="b2-r text-ts">
                Estimated total{' '}
                <span className="num h5-b ml-1 align-middle text-text">
                  {formatNaira(totalKobo)}
                </span>
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <AppButton variant="outline" href="/buyer/browse" startIcon={<Search />}>
                  Browse more
                </AppButton>
                <AppButton
                  onClick={addAll}
                  disabled={lines.length === 0}
                  startIcon={<ShoppingBasket />}
                >
                  Add all to basket
                </AppButton>
              </div>
            </footer>
          </section>
        )}
      </div>

      {status === 'done' && (
        <p className="f1-r text-center text-ts">
          Quantities are estimates for {plan?.servings} people — adjust them in your{' '}
          <Link href="/buyer/basket" className="font-bold text-primary hover:underline">
            basket <ArrowRight className="inline size-3" aria-hidden />
          </Link>
        </p>
      )}
    </div>
  );
}

function EmptyState({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center px-4 py-14 text-center sm:py-20">
      <span aria-hidden className="text-5xl">
        {emoji}
      </span>
      <h2 className="h6-b mt-4 text-text">{title}</h2>
      <p className="b2-r mt-2 max-w-sm text-ts">{body}</p>
    </div>
  );
}
