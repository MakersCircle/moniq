import type { TxnFilter } from '@/hooks/useComputed';
import type { Account, Category } from '@/types';

type Scope = 'account' | 'category';
const parameter = 'showTransactions';

export function ledgerDrilldownHref(scope: Scope, id: string): string {
  const query = new URLSearchParams({ [parameter]: scope, record: id });
  return `/transactions?${query}`;
}

export function readLedgerDrilldown(
  query: URLSearchParams,
  accounts: Account[],
  categories: Category[]
): { filter: TxnFilter | null; remainingQuery: URLSearchParams } | null {
  const scope = query.get(parameter);
  if (scope !== 'account' && scope !== 'category') return null;

  const id = query.get('record');
  const remainingQuery = new URLSearchParams(query);
  remainingQuery.delete(parameter);
  remainingQuery.delete('record');

  if (scope === 'account') {
    const account = accounts.find(item => item.id === id && !item.isDeleted);
    return { filter: account ? { accountIds: [account.id] } : null, remainingQuery };
  }

  const category = categories.find(item => item.id === id && !item.isDeleted);
  return { filter: category ? { categoryIds: [category.id] } : null, remainingQuery };
}
