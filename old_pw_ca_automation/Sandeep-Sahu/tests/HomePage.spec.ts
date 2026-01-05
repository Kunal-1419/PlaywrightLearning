import { test, expect } from '@playwright/test';

test('Home Page', async ({ page }) => {

  await page.goto('https://demoblaze.com/');

  const pageTitle = await page.title();
  console.log('Page title is : ', pageTitle);

  const pageURL = await page.url();
  console.log('Page url is ', pageURL);

  await expect(page).toHaveTitle('STORE');
  await expect(page).toHaveURL('https://demoblaze.com/');

  await page.close();
});
