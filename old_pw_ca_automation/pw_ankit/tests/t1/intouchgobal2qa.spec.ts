import { test, expect } from '@playwright/test';

test('marykayintouch', async ({ page }) => {
  await page.goto('https://qa.mk.marykayintouch.de/s/login/?language=de');
  //await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/.*\/s\/login/);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Mary Kay InTouch | Deutschland/);
});

test('Verify MaryKay Intouch login page loads correctly', async ({ page }) => {

  await test.step('Navigate to login page', async () => {
    await page.goto('https://qa.mk.marykayintouch.de/s/login/?language=de', {
      waitUntil: 'domcontentloaded'
    });
  });

  await test.step('Wait for page load state', async () => {
    await page.waitForLoadState('networkidle');
  });

  await test.step('Validate URL', async () => {
    await expect(page).toHaveURL(/.*\/s\/login/);
  });

  await test.step('Validate page title', async () => {
    await expect(page).toHaveTitle(/Mary Kay InTouch | Deutschland/);
  });

});