import { test, expect } from '@playwright/test';
const loginData = require('../testdata/loginData');
const loginLocators = require('../locators/locators');
const path = require('path');



test('Upload Profile Picture',async({page}) => {

    await page.goto(loginData.siteUrl.pageUrl);
    await page.waitForTimeout(5000);
    await page.fill(loginLocators.consultantInput , loginData.validUser.username);
    await page.fill(loginLocators.passwordInput, loginData.validUser.password);
    await page.click(loginLocators.loginButton);
    await page.waitForTimeout(10000);

    await page.click(loginLocators.myAccountPage.profileIcon)
    await page.click(loginLocators.myAccountPage.myaccountOption)
    await page.waitForTimeout(10000);
    await page.click(loginLocators.myAccountPage.uploadPhotoLink)
    const filePath = path.resolve(
  __dirname,
  '../testdata/ProfilePicture.png'
);
    const fileInput = page.locator('input[type="file"]');
    await page.waitForTimeout(5000);
    await fileInput.setInputFiles(filePath)
    await page.waitForTimeout(5000);
    await page.click(loginLocators.myAccountPage.saveFileButton)

})