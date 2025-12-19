import {test, expect, chromium} from "@playwright/test"

test.describe.parallel("Login with Multiple Users", async () => {   

    test("User1", async () => {
        // User1
        const browser = await chromium.launch();
    
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
        await page.locator('#login-form-email').fill('4A78856B-2CE8-4BFF-A040-78D9B8664D8B');
        await page.locator('#login-form-password').fill('Mk_12345');
        await Promise.all([
            page.waitForNavigation(),
            page.click("//button[normalize-space()='Login']")
        ]);

        await browser.close();
    })

    test("User2", async () => {
        // User2
        const browser = await chromium.launch();
        
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
        await page.locator('#login-form-email').fill('0CFFFF06-2153-4BC5-A023-61534E0BC5C5');
        await page.locator('#login-form-password').fill('Mk_12345');
        await Promise.all([
            page.waitForNavigation(),
            page.click("//button[normalize-space()='Login']")
        ]);

        await browser.close();
    })

});


