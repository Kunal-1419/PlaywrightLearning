import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await test.step('open browser with url', async () => {
    await page.goto('https://www.saucedemo.com/');
  });
  await test.step('validate that home page is opened', async () => {
    await expect(page.locator('#root')).toContainText('Swag Labs');
  });
  await test.step('enter username and password and click on login button', async () => {
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('Manmohit');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('Password');
    await page.locator('[data-test="login-button"]').click();
  })
  await test.step('validate login error', async () => {
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  });
});