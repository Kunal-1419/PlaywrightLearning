import { test, expect } from '@playwright/test';

test('Input', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    // InputBox - firstname
    // page.locator("//input[@id='name']").fill("Sandeep")
    await expect(await page.locator("//input[@id='name']")).toBeVisible();
    await expect(await page.locator("//input[@id='name']")).toBeEmpty();
    await expect(await page.locator("//input[@id='name']")).toBeEditable();
    await expect(await page.locator("//input[@id='name']")).toBeEnabled();
    await page.fill("//input[@id='name']", 'Sandeep')
    await page.waitForTimeout(5000);

})