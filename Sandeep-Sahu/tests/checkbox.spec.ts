import { test, expect } from '@playwright/test';

test('Radio', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    // Single Checkbox
    // await page.getByRole('checkbox', { name: 'Monday' }).check();
    await page.waitForTimeout(5000);
    // Click on Multiple Checkbox
    const dayArray: String[] = ['Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday']
    console.log(dayArray.length);
    for (let index = 0; index < dayArray.length; index++) {
        await page.getByRole('checkbox', { name: `${dayArray[index]}` }).check();
        await expect(await page.getByRole('checkbox', { name: `${dayArray[index]}` })).toBeChecked();
        await expect(await page.getByRole('checkbox', { name: `${dayArray[index]}` }).isChecked()).toBeTruthy();
    }

    for (let index = 0; index < dayArray.length - 3; index++) {
        if (await page.getByRole('checkbox', { name: `${dayArray[index]}` }).isChecked()) {
            await page.getByRole('checkbox', { name: `${dayArray[index]}` }).uncheck();
        }

    }
    
    await page.waitForTimeout(5000);
})