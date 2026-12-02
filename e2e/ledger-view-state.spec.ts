import { expect, test } from './fixtures/demo';
import { fillLedgerSearch } from './helpers/ledgerSearch';

test('LEDGER-23: Ledger view survives navigation and resets on refresh', async ({
  seededDemoPage: page,
}) => {
  const profile = test.info().project.name;
  test.skip(!['desktop', 'iphone-portrait'].includes(profile));
  const mobile = profile === 'iphone-portrait';
  const ledgerLink = page.getByRole('link', { name: 'Ledger', exact: true });
  await ledgerLink.click();

  const account = async () => {
    if (mobile) {
      await page.getByRole('button', { name: /^Filters/ }).click();
      await page
        .getByRole('dialog', { name: 'Filters' })
        .getByRole('button', { name: /^Account(?: Filter active)?$/ })
        .click();
    } else {
      await page.getByRole('button', { name: 'Filter by account' }).click();
    }
    return page.getByRole('checkbox', { name: 'Fixture Checking', exact: true });
  };

  const enableBalance = async () => {
    await (await account()).check();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Columns', exact: true }).click();
    await page.getByRole('checkbox', { name: 'Balance', exact: true }).check();
    await page.keyboard.press('Escape');
  };

  const balance = page.locator('[data-ledger-column-header]').getByText('Balance', { exact: true });
  await enableBalance();
  if (mobile) {
    const measureDot = (selector: string) =>
      page.locator(selector).evaluate(dot => {
        const button = dot.closest('button')!.getBoundingClientRect();
        const bounds = dot.getBoundingClientRect();
        return {
          top: bounds.top - button.top,
          right: button.right - bounds.right,
          size: bounds.width,
        };
      });
    const filterDot = await measureDot('[data-ledger-filter-indicator]');
    const columnsDot = await measureDot('[data-testid="columns-active-indicator"]:visible');
    expect(columnsDot).toEqual(filterDot);
    expect(columnsDot).toEqual({ top: 8, right: 8, size: 6 });
  }

  await fillLedgerSearch(page, 'Fixture paycheck');
  await expect(page.getByText('Fixture groceries', { exact: true })).toHaveCount(0);
  await expect(balance).toBeVisible();

  await page.getByRole('link', { name: 'Dashboard', exact: true }).click();
  await page.goBack();
  await expect(balance).toBeVisible();
  await expect(page.getByText('Fixture paycheck', { exact: true })).toBeVisible();
  await expect(page.getByText('Fixture groceries', { exact: true })).toHaveCount(0);
  await page.goForward();
  await ledgerLink.click();
  await expect(balance).toBeVisible();

  const selectedAccount = await account();
  await expect(selectedAccount).toBeChecked();
  await selectedAccount.uncheck();
  await page.keyboard.press('Escape');
  await expect(balance).toHaveCount(0);
  await expect(page.getByText('Fixture groceries', { exact: true })).toHaveCount(0);

  await enableBalance();
  await page.reload();
  await expect(page.getByText('Fixture groceries', { exact: true })).toBeVisible();
  await expect(balance).toHaveCount(0);
  await expect(await account()).not.toBeChecked();
});
