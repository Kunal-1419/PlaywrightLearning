import {SoftAssert , ConversionUtils } from 'pw_ca_playwright_utils'
import { test } from '@playwright/test';
const loginData = require('../testdata/loginData');
const loginLocators = require('../locators/locators');

test('Soft assertion example', async ({ page }) => {
  const softAssert = new SoftAssert(page);

  await page.goto(loginData.siteUrl.pageUrl);
  await page.fill(loginLocators.consultantInput , loginData.validUser.username);
  await page.fill(loginLocators.passwordInput, loginData.validUser.password);
  await softAssert.toHaveText(
    page.locator(loginLocators.loginButton),
    'Log In',
    'Text mismatch'
  );
  await page.click(loginLocators.loginButton);
  await page.waitForTimeout(20000);
  await softAssert.toBe(
    await page.title(),
    'Home',
    'Page title mismatch'
  );
  const titleLength = ConversionUtils.intToString(
    (await page.title()).length
  );
  console.log('Title length as string:', titleLength);
  softAssert.assertAll();
});
