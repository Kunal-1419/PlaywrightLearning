import {test, expect} from '@playwright/test';
test('Mouse Hover', async ({page}) => {
   await page.goto('https://testautomationpractice.blogspot.com/')
   await page.locator('.dropbtn').hover();
   await page.waitForTimeout(2000);
   const contentElements = await page.$$('dropdown-content')
   for (const i of contentElements){
    await i.hover();
   }
})