import {test,expect} from '@playwright/test'
test('flaky', async ({page})=> {
 await page.goto('https://demowebshop.tricentis.com/');
await page.locator('.ico-login').click();
await page.getByRole('textbox',{name : 'Email:'}).type('sandeep@cloudanalogy.com',{delay : 150})
await page.getByRole('textbox',{name : 'Password:'}).type('SaNdEEP@2112',{delay : 150})
await page.locator('.button-1.login-button').click();
await page.waitForTimeout(6000);
await page.waitForSelector("//a[contains(text(),'sandeep@cloudanalogy.com')]",{timeout : 5000})
})