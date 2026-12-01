import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  { name: 'Base', description: 'Everything you need to track your money.' },
  { name: 'Popular', description: 'Everything in Base, with a more flattering name.' },
  {
    name: 'Max',
    description: 'Everything in Popular, with absolutely no additional fees or features.',
  },
];

export default function Pricing() {
  return (
    <main className="min-h-[var(--app-viewport-height)] bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-8 sm:px-10 sm:py-12">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Moniq
        </Link>
        <header className="mb-8 mt-10 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 sm:mt-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Pricing</h1>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Three ways to pay nothing.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map(plan => (
            <section
              key={plan.name}
              aria-label={plan.name}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <h2 className="text-lg font-semibold">{plan.name}</h2>
              <p className="my-4 font-mono text-5xl font-bold tracking-tight">$0</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
            </section>
          ))}
        </div>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get started <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
