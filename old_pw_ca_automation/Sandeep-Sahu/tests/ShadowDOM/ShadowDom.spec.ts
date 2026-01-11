import {test, expect} from '@playwright/test';
import { chromium } from '@playwright/test';
test('Handle pages/windows', async () => {
 const broswer = await chromium.launch();
 const context = await broswer.newContext();
 const page1 = await context.newPage()
 const page2 = await context.newPage()
 const allPages =  context.pages()
 console.log("No of pages are : "+allPages.length)
 await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
 const pageTitle = await page1.title()
 expect(page1).toHaveTitle(pageTitle)
 await page2.goto('https://www.orangehrm.com/')
 const page2Title = await page2.title();
 expect (page2).toHaveTitle(page2Title)
 await Promise.all([
  page1.waitForTimeout(2000),
  page2.waitForTimeout(2000)
]);

test('Shadow dow', async () =>{
    const browser = await chromium.launch();
    const page = await browser.newPage()
    await page.goto('https://selectorshub.com/xpath-practice-page/')
    // await page.locator("book-app >>> app-header >>> app-toolbar >> ")
    const root = await page.locator('#userName')
    await root.locator('#kils').type('Sandeep',{delay : 100})
    await browser.close();
})
})

test.only('Handle multiple pages/windows', async () => {
 const broswer = await chromium.launch();
 const context = await broswer.newContext();
 const page1 = await context.newPage()
 const allPages =  context.pages()
 console.log("No of pages are : "+allPages.length)
 await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
 const pageTitle = await page1.title()
 await expect(page1).toHaveTitle(pageTitle)
 const pagePromise = context.waitForEvent('page')
 await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()
 const newpage = await pagePromise
 const npt = await newpage.title();
 await expect(newpage).toHaveTitle(npt)
 await broswer.close()
})
