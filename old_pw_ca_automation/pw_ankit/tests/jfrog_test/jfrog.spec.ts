import { test, expect } from '@playwright/test';
import { SoftAssert } from 'pw_ca_playwright_utils';

test('Soft assertion usage', async ({ page }) => {
  const softAssert = new SoftAssert();

  await page.goto('https://playwright.dev/');

  await softAssert.expect(async () => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  await softAssert.expect(async () => {
     await page.getByRole('link', { name: 'Get started' }).click();
  });

  softAssert.assertAll();
});