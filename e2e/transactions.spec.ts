import { expect, test } from '@playwright/test';

test.describe('transactions', () => {
  test('list page shows transaction links', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('a[href^="/transaction/"]');
    await expect(links.first()).toBeVisible({ timeout: 60_000 });
    expect(await links.count()).toBeGreaterThan(0);
  });

  test('opens transaction detail from list', async ({ page }) => {
    await page.goto('/');
    const first = page.locator('a[href^="/transaction/"]').first();
    await first.waitFor({ state: 'visible', timeout: 60_000 });
    const href = await first.getAttribute('href');
    expect(href).toMatch(/^\/transaction\/.+/);
    await first.click();
    await expect(page).toHaveURL(href!);
    await expect(page.locator('.detail-amount')).toBeVisible({ timeout: 60_000 });
    await expect(page.locator('.detail-merchant')).toBeVisible();
  });

  test('unknown transaction id redirects to home', async ({ page }) => {
    await page.goto('/transaction/__no_such_transaction__');
    await expect(page).toHaveURL('/');
    await expect(page.locator('a[href^="/transaction/"]').first()).toBeVisible({
      timeout: 60_000,
    });
  });
});
