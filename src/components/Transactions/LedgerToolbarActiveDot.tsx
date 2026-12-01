import type { ComponentProps } from 'react';

export function LedgerToolbarActiveDot(props: ComponentProps<'span'>) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className="pointer-events-none absolute right-2 top-2 size-1.5 rounded-full bg-destructive ring-2 ring-background"
    />
  );
}
