import {test, expect, chromium} from "@playwright/test"

test("Login with Multiple Users", async () => {

    // User1
    const browser1 = await chromium.launch();
    
    const context1 = await browser1.newContext();
    const page1 = await context1.newPage();

    await page1.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
    await page1.locator('#login-form-email').fill('4A78856B-2CE8-4BFF-A040-78D9B8664D8B');
    await page1.locator('#login-form-password').fill('Mk_12345');
    await Promise.all([
        page1.waitForNavigation(),
        page1.click("//button[normalize-space()='Login']")
    ]);

    await browser1.close();

    // User2
    const browser2 = await chromium.launch();
    
    const context2 = await browser2.newContext();
    const page2 = await context2.newPage();

    await page2.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
    await page2.locator('#login-form-email').fill('0CFFFF06-2153-4BC5-A023-61534E0BC5C5');
    await page2.locator('#login-form-password').fill('Mk_12345');
    await Promise.all([
        page2.waitForNavigation(),
        page2.click("//button[normalize-space()='Login']")
    ]);

    await browser2.close();

});


