import { createContext, useContext } from 'react';
import type { TxnFilter } from './useComputed';

export const defaultLedgerColumns = { category: false, account: false, balanceAfter: false };
export type LedgerDatePeriod = 'day' | 'week' | 'month' | 'year' | 'custom';

export interface LedgerView {
  filter: TxnFilter;
  datePeriod: LedgerDatePeriod;
  optionalColumns: typeof defaultLedgerColumns;
  setFilter: (filter: TxnFilter | ((current: TxnFilter) => TxnFilter)) => void;
  setDatePeriod: (period: LedgerDatePeriod) => void;
  toggleColumn: (column: keyof typeof defaultLedgerColumns) => void;
  resetColumns: () => void;
}

export const LedgerViewContext = createContext<LedgerView | null>(null);

export function useLedgerView(): LedgerView {
  const view = useContext(LedgerViewContext);
  if (!view) throw new Error('Ledger view must be used within its workspace provider');
  return view;
}
