import { test, expect } from '@playwright/test';

test('Radio', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    // Radio Buttons
    const radioCheckbox = await page.locator(`(//div[@class='form-check form-check-inline']//input)`).count();
    for (let index = 1; index <= radioCheckbox; index++){
        await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`).check();
        await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`)).toBeChecked();
        await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`).isChecked()).toBeTruthy();
    }
    await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[1]`).isChecked()).toBeFalsy();
    console.log(radioCheckbox)
    await page.waitForTimeout(5000);
})