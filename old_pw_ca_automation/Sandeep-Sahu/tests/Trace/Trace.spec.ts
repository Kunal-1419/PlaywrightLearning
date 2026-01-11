import {test,expect} from '@playwright/test'
test('Trace', async ({page,context})=> {

    context.tracing.start({screenshots:true,
        snapshots:true
    })
    await page.goto('https://demowebshop.tricentis.com/');

await page.locator('.ico-login').click();
await page.getByRole('textbox',{name : 'Email:'}).type('sandeep@cloudanalogy.com',{delay : 150})
await page.getByRole('textbox',{name : 'Password:'}).type('SaNdEEP@2112',{delay : 150})
await page.locator('.button-1.login-button').click();
await page.waitForTimeout(6000);
await page.waitForSelector("//a[contains(text(),'sandeep@cloudanalogy.com')]",{timeout : 5000})
context.tracing.stop({path: 'trace.zip'})
// * we can trace file setting trace : on in playwright config 
// * we can create by using command npx playwright test --trace on
// * we can explicity use by context.tracing.start('screenshot,snapshots)
// * we can stop by context.tracing.stop({path:'define.zip'})
//* we can open this zip by npx playwright show-trace define.zip
// * and by utility drap file to https://trace.playwright.dev/ 


})