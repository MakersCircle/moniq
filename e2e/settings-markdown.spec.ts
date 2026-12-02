import type { DataState } from '../src/store/types';
import { expect, test } from './fixtures/demo';

test('SETTINGS-MD-01: copy Settings lists as Markdown', async ({ seededDemoPage: page }) => {
  test.skip(!['desktop', 'iphone-portrait'].includes(test.info().project.name));
  await page.evaluate(() => {
    const app = window as typeof window & { useDataStore: { getState: () => DataState } };
    const store = app.useDataStore.getState();
    const archived = store.addCategory({
      group: 'Needs',
      head: 'Fixture Food',
      subHead: 'Snacks | tea',
      isActive: true,
    });
    store.archiveCategory(archived.id);
    const deleted = store.addCategory({ group: 'Wants', head: 'Omit me', isActive: true });
    store.deleteCategory(deleted.id);
    const { accountId } = store.addAccount(
      { name: 'Archived Bank', type: 'Asset', initialBalance: 4, isActive: true },
      'Archived Card'
    );
    store.archiveAccount(accountId);
    const method = app.useDataStore.getState().methods.find(item => item.name === 'Archived Card');
    if (!method) throw new Error('Missing payment method');
    store.archiveMethod(method.id);

    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value: string) => {
          if (document.body.dataset.rejectClipboard) throw new Error('Permission denied');
          document.body.dataset.copiedMarkdown = value;
        },
      },
    });
  });

  await page.locator('a[href="/settings"]:visible').first().click();
  const copy = page.getByRole('button', { name: 'Copy Markdown', exact: true });
  const copyFrom = async (path: string) => {
    await page.locator(`a[href="/settings/${path}"]:visible`).first().click();
    await page.evaluate(() => delete document.body.dataset.copiedMarkdown);
    const settingsPage = page.locator(`#tour-target-${path}-page`);
    const button = settingsPage.getByRole('button', { name: 'Copy Markdown', exact: true });
    await expect(button).toBeVisible();
    const info = await settingsPage
      .getByRole('button', { name: 'Info', exact: true })
      .first()
      .boundingBox();
    const heading = await settingsPage.getByRole('heading', { level: 2 }).boundingBox();
    const action = await button.boundingBox();
    if (!info || !heading || !action) throw new Error('Settings header controls are missing');
    expect(info.x - (heading.x + heading.width)).toBeGreaterThanOrEqual(0);
    expect(info.x - (heading.x + heading.width)).toBeLessThanOrEqual(12);
    expect(action.x).toBeGreaterThan(info.x + info.width);
    expect(action.y).toBeLessThan(info.y + info.height);
    expect(action.y + action.height).toBeGreaterThan(info.y);
    await button.click();
    await expect.poll(() => page.locator('body').getAttribute('data-copied-markdown')).toBeTruthy();
    return (await page.locator('body').getAttribute('data-copied-markdown'))!;
  };

  expect(await copyFrom('accounts')).toContain('Archived Bank | Asset');
  const categories = await copyFrom('categories');
  expect(categories).toContain('- Fixture Food\n  - Snacks \\| tea (Archived)');
  expect(categories).not.toContain('Omit me');
  expect(await copyFrom('methods')).toContain('Archived Card | Archived Bank | Archived');

  await page.evaluate(() => {
    document.body.dataset.rejectClipboard = 'true';
  });
  await copy.click();
  await expect(page.getByText('Could not copy Markdown', { exact: true })).toBeVisible();
});
