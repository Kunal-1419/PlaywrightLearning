import {test,expect,Locator,Page,chromium,webkit} from "@playwright/test"
// browser --> context --> Pages

test("Browser Context",async()=>{

    const browser = await chromium.launch();         // Create Browser
    const context = await browser.newContext();    // Create Context
    const page1 = await context.newPage();          // Create Page
 const page2 = await context.newPage(); 

  console.log("No of pages : " , context.pages().length);

    await page1.goto("https://playwright.dev/");
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");

    await page2.goto("https://www.selenium.dev/");
    await expect(page2).toHaveTitle("Selenium")

    await page1.waitForTimeout(5000);
    await page2.waitForTimeout(3000);
})