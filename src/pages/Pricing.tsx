import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const plans = [
  { name: 'Base', description: 'Track your everyday income and expenses.' },
  {
    name: 'Popular',
    description: 'Plan your budget and see where your money goes.',
    featured: true,
  },
  {
    name: 'Max',
    description: 'Manage multiple accounts and keep a complete view of your finances.',
  },
];

const features = [
  'Accounts and payment methods',
  'Transaction ledger and categories',
  'Budgets and spending insights',
  'PDF ledger reports',
  'Offline access',
  'Optional Google Sheets sync',
];

export default function Pricing() {
  return (
    <main className="min-h-[var(--app-viewport-height)] bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-8">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Moniq
        </Link>

        <header className="mx-auto mb-8 mt-8 max-w-2xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 sm:mb-12 sm:mt-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Choose a plan</h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Track your spending, build a budget, and manage your accounts in one place.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map(plan => (
            <section
              key={plan.name}
              aria-label={plan.name}
              className={cn(
                'flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card',
                plan.featured ? 'border-primary/70' : 'border-border'
              )}
            >
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-semibold tracking-tight">{plan.name}</h2>
                  {plan.featured && (
                    <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-foreground">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:min-h-16">
                  {plan.description}
                </p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-bold tracking-tight">$0</span>
                </div>
                <ul className="mt-5 space-y-3 border-t border-border pt-5">
                  {features.map(feature => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm">
                      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border bg-muted/25 p-4">
                <Link
                  to="/"
                  aria-label={`Get started with ${plan.name}`}
                  className={cn(
                    'flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors',
                    plan.featured
                      ? 'border-transparent bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'border-border bg-background hover:bg-accent'
                  )}
                >
                  Get started <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
