import {test,expect} from "@playwright/test";
test("Handle Popup Windows",async({browser})=>{
    const context = await browser.newContext();
    const page = await browser.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const [newPopup1] = await Promise.all([page.waitForEvent('popup'),page.locator('#PopUp').click()]);
    const [newPopup2] = await Promise.all([page.waitForEvent('popup'),page.locator('#PopUp').click()]);

    const pages = context.pages();

    console.log("No. of pages",pages);
    await newPopup1.locator('.navbar-toggler-icon').click();
    
    await page.waitForTimeout(5000);
})