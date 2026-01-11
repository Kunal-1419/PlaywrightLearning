import {test, expect} from '@playwright/test'

test('ScreenShot Demo', async ({page}) => {
const timestamp = Date.now(); 
console.log(timestamp)   
await page.goto('https://demowebshop.tricentis.com/')
// await page.screenshot({path : `ScreenShot/Homepage${timestamp}.png`})

// full page screenshot
// await page.screenshot({path : `ScreenShot/Homepage${timestamp}fullpage.png`,fullPage:true})
const logo = await page.locator('.nivo-main-image')
await logo.screenshot({path : `ScreenShot/Homepage${timestamp}.png`})
})

test.only('Screenshot only on failure', async ({page})=> {
    await page.goto('https://demowebshop.tricentis.com/');

await page.locator('.ico-login').click();
await page.getByRole('textbox',{name : 'Email:'}).type('sandeep@cloudanalogy.com',{delay : 150})
await page.getByRole('textbox',{name : 'Password:'}).type('SaNdEEP@21120',{delay : 150})
await page.locator('.button-1.login-button').click();
await page.waitForTimeout(6000);
await page.waitForSelector("//a[contains(text(),'sandeep@cloudanalogy.com')]",{timeout : 5000})

})