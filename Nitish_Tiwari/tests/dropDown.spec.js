import { test, expect } from '@playwright/test';
const loginData = require('../testdata/loginData');
const loginLocators = require('../locators/locators');

test('Alert Handling', async ({ page }) => {
    await page.goto(loginData.siteUrl.testautomationblog);

    await page.locator(loginLocators.automationPracticeLocators.countryDropDown).selectOption('India') //By visible Text
    // await page.locator(loginLocators.automationPracticeLocators.countryDropDown).selectOption({lable:'India'}) //By visible label
    // await page.locator(loginLocators.automationPracticeLocators.countryDropDown).selectOption({index:9}) //By value
    await page.waitForTimeout(5000);
});
