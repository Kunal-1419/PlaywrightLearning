import { test, expect } from '@playwright/test';
const loginData = require('../testdata/loginData');
const loginLocators = require('../locators/locators');

test('Login With Valid IBC', async ({ page }) => {
  await page.goto(loginData.siteUrl.pageUrl);
  await page.waitForTimeout(5000);
  await page.fill(loginLocators.consultantInput , loginData.validUser.username);
  await page.fill(loginLocators.passwordInput, loginData.validUser.password);
  await page.click(loginLocators.loginButton);
  await page.waitForTimeout(10000);
  await expect(page).toHaveTitle(loginData.siteUrl.pageTitle, { state: 'visible' })
});
