import { test, expect } from '@playwright/test';
const loginData = require('../testdata/loginData');
const loginLocators = require('../locators/locators');

test('Alert Handling', async ({ page }) => {
  await page.goto(loginData.siteUrl.testautomationblog);
  page.on('dialog', async dialog => {
      console.log('Alert message:', dialog.message());
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('I am an alert box!')
      await dialog.accept();
    });
    await page.click(loginLocators.automationPracticeLocators.alertBox);
    await page.waitForTimeout(5000);

});

test('Confirming Dialog Alert Handling', async ({ page }) => {
  await page.goto(loginData.siteUrl.testautomationblog);
  page.on('dialog', async dialog => {
      console.log('Alert message:', dialog.message());
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toContain('Press a button!')
      await dialog.accept();  //To accept the alert
      //await dialog.dismiss(); //To dismiss the alert
    });
    await page.click(loginLocators.automationPracticeLocators.confirmationAlertBox);
    await expect(page.locator(loginLocators.automationPracticeLocators.confirmationAlertBoxMessage)).toHaveText("You pressed OK!")
    await page.waitForTimeout(3000);

});