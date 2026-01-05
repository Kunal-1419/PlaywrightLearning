import {test,expect,chromium,webkit} from "@playwright/test";

test("Handle Multiple Tabs in One Context" , async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const [newPage] = await Promise.all([context.waitForEvent("page"), page.locator('button:has-text("New Tab")').click()])

    const totalTabs = context.pages();
    console.log(totalTabs.length);

    console.log(page.url());
    console.log(newPage.url());

    console.log(await totalTabs[0].title());
    console.log(await totalTabs[1].title());

    await page.waitForTimeout(5000);

})