import type { DataState } from '../src/store/types';
import { expect, test } from './fixtures/demo';

test('ACCOUNT-06: Settings shows signed current balances and updates after ledger changes', async ({
  seededDemoPage: page,
}) => {
  test.skip(!['desktop', 'iphone-portrait'].includes(test.info().project.name));
  await page.goto('/settings/accounts');
  await expect(page.getByText('Fixture Checking', { exact: true })).toBeVisible();

  await page.evaluate(() => {
    const app = window as typeof window & { useDataStore: { getState: () => DataState } };
    const store = app.useDataStore.getState();
    store.addAccount({
      name: 'Fixture Card',
      type: 'Liability',
      initialBalance: 500,
      isActive: true,
    });
    const { accountId } = store.addAccount({
      name: 'Overpaid Card',
      type: 'Liability',
      initialBalance: -75,
      isActive: true,
    });
    store.archiveAccount(accountId);
    store.addAccount({ name: 'Empty Account', type: 'Asset', initialBalance: 0, isActive: true });
    store.addAccount({
      name: 'Overdrawn Account',
      type: 'Asset',
      initialBalance: -35,
      isActive: true,
    });
  });

  const row = (name: string) => page.getByText(name, { exact: true }).locator('xpath=../../..');
  const debit = row('Fixture Checking');
  await expect(debit.getByText(/^\+.*2,750\.00$/)).toHaveClass(/text-income/);
  await expect(row('Fixture Card').getByText(/^-.*500\.00$/)).toHaveClass(/text-expense/);
  await expect(page.getByText(/^\+.*75\.00$/)).toHaveClass(/text-expense/);
  await expect(row('Empty Account').getByText(/^[^+\-\d]+0\.00$/)).toBeVisible();
  await expect(row('Overdrawn Account').getByText(/^-.*35\.00$/)).toHaveClass(/text-income/);

  await page.evaluate(() => {
    const app = window as typeof window & { useDataStore: { getState: () => DataState } };
    const store = app.useDataStore.getState();
    const expense = store.transactions.find(
      transaction => transaction.note === 'Fixture groceries'
    );
    if (!expense) throw new Error('Missing expense fixture');
    store.updateTransaction(expense.id, {
      amount: 300,
      entries: expense.entries.map(entry => ({ ...entry, amount: 300 })),
    });
  });
  await expect(debit.getByText(/^\+.*2,700\.00$/)).toBeVisible();

  await page.evaluate(() => {
    const app = window as typeof window & { useDataStore: { getState: () => DataState } };
    const store = app.useDataStore.getState();
    const expense = store.transactions.find(
      transaction => transaction.note === 'Fixture groceries'
    );
    if (!expense) throw new Error('Missing expense fixture');
    store.deleteTransaction(expense.id);
  });
  await expect(debit.getByText(/^\+.*3,000\.00$/)).toBeVisible();
});
