import {test,expect} from '@playwright/test';

test('Verifying the title of the page',async ({page})=>{
    await page.goto('https://www.saucedemo.com/');

    //assertion
    await expect(page).toHaveTitle(/Swag Labs/);
})