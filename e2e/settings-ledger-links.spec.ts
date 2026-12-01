import type { DataState } from '../src/store/types';
import { expect, test } from './fixtures/demo';
import { fillLedgerSearch } from './helpers/ledgerSearch';

test('LEDGER-24: Settings opens Ledger at account, category, and subcategory scope', async ({
  seededDemoPage: page,
}) => {
  test.skip(!['desktop', 'iphone-portrait'].includes(test.info().project.name));
  await page.evaluate(() => {
    const app = window as typeof window & { useDataStore: { getState: () => DataState } };
    const store = app.useDataStore.getState();
    const { accountId, methodId } = store.addAccount(
      { name: 'Archived Wallet', type: 'Asset', initialBalance: 0, isActive: true },
      'Wallet'
    );
    const date = store.transactions[0].date;
    const addExpense = (group: 'Needs' | 'Wants', note: string, subHead?: string) => {
      const { id: targetId } = store.addCategory({
        group,
        head: 'Fixture Food',
        subHead,
        isActive: true,
      });
      store.addTransaction({
        date,
        uiType: 'expense',
        amount: 10,
        accountId,
        targetId,
        methodId,
        note,
      });
      return targetId;
    };
    const snacks = addExpense('Needs', 'Archived snack purchase', 'Snacks');
    addExpense('Wants', 'Different group purchase', 'Takeout');
    store.archiveCategory(snacks);
    store.archiveAccount(accountId);
    store.addCategory({ group: 'Wants', head: 'Unused Category', isActive: true });
  });

  const settings = page.locator('a[href="/settings"]:visible').first();
  const openSettingsPage = async (path: string) => {
    await settings.click();
    await expect(page).toHaveURL(/\/settings$/);
    await page.locator(`a[href="/settings/${path}"]:visible`).first().click();
  };
  const expectLedger = async (notes: string[]) => {
    await expect(page).toHaveURL(/\/transactions$/);
    const rows = page.locator('[data-ledger-row]');
    await expect(rows).toHaveCount(notes.length);
    for (const note of notes) await expect(rows.getByText(note, { exact: true })).toBeVisible();
  };

  await page.getByRole('link', { name: 'Ledger', exact: true }).click();
  await fillLedgerSearch(page, 'deliberately-no-match');

  await openSettingsPage('categories');
  const needs = page
    .locator('section')
    .filter({ has: page.getByRole('heading', { name: 'Needs', exact: true }) });
  await needs.getByRole('link', { name: 'Fixture Food', exact: true }).click();
  await expectLedger(['Fixture groceries']);

  await openSettingsPage('categories');
  const snacks = page.getByRole('link', { name: 'Snacks', exact: true });
  await expect(snacks.locator('..').getByRole('link', { name: 'Fixture Food' })).toHaveCount(0);
  await snacks.click();
  await expectLedger(['Archived snack purchase']);

  await openSettingsPage('accounts');
  await page.getByRole('link', { name: 'Archived Wallet', exact: true }).click();
  await expectLedger(['Archived snack purchase', 'Different group purchase']);

  // The scope is consumed once, so clearing it and returning to Ledger stays clear.
  const isMobile = test.info().project.name === 'iphone-portrait';
  if (isMobile) {
    await page.getByRole('button', { name: /^Filters/ }).click();
    await page.getByRole('button', { name: 'Clear filters' }).click();
  } else {
    await page.getByRole('button', { name: 'Filter by account' }).click();
    await page.getByRole('checkbox', { name: 'Archived Wallet', exact: true }).uncheck();
  }
  await page.keyboard.press('Escape');
  await expectLedger([
    'Fixture paycheck',
    'Fixture groceries',
    'Archived snack purchase',
    'Different group purchase',
  ]);
  await page.getByRole('link', { name: 'Dashboard', exact: true }).click();
  await page.getByRole('link', { name: 'Ledger', exact: true }).click();
  await expect(page.locator('[data-ledger-row]')).toHaveCount(4);

  await openSettingsPage('categories');
  await page.getByRole('link', { name: 'Unused Category', exact: true }).click();
  await expectLedger([]);
  await expect(page.getByText('No transactions found matching your filters.')).toBeVisible();
});
