import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'screenshots');
const baseUrl =
  process.env.SCREENSHOT_BASE_URL ?? 'http://127.0.0.1:4173';

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(baseUrl, { waitUntil: 'load' });
await page.waitForSelector('a[href^="/transaction/"]', { timeout: 60000 });
await page.screenshot({
  path: join(outDir, 'transactions-list.png'),
  fullPage: true,
});

await page.locator('a[href^="/transaction/"]').first().click();
await page.waitForURL(/\/transaction\//);
await page.waitForSelector('.detail-amount', { timeout: 60000 });
await page.screenshot({
  path: join(outDir, 'transaction-detail.png'),
  fullPage: true,
});

await browser.close();
