import {test, expect, chromium} from "@playwright/test";

test("Login to MK Storefront", async () => {

    test.setTimeout(100000);

    const browser = await chromium.launch({
        headless: false,
        args: ['--start-maximized']
    });

    const context = await browser.newContext({
        viewport: null
    });

    const page = await context.newPage();

    await page.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
    await page.locator('#login-form-email').fill('0CFFFF06-2153-4BC5-A023-61534E0BC5C5');
    await page.locator('#login-form-password').fill('Mk_12345');
    await Promise.all([
        page.waitForNavigation(),
        page.click("//button[normalize-space()='Login']")
    ]);


    await page.getByPlaceholder('Search').fill("Matte");
    await page.getByPlaceholder('Search').click();
    await page.waitForSelector("//div[@class='suggestions']", {state : "visible"});
    for (let i = 1; i < 5; i++) {
        await page.locator(`(//div[@class='col-12 item'])[${i}]//button`).click();
    }

    await page.click("(//*[name()='path'])[8]");
    
    await page.click("//div[contains(@class, 'checkout-continue-desktop')]//a[normalize-space()='Checkout']");

    await page.waitForTimeout(3000);

    if(await page.isVisible("//a[contains(@class,'automation-checkout-checkoutLink') and contains(@class,'promotion-pop-up-checkout')]")){
        await page.waitForTimeout(5000);
        await page.locator("//a[contains(@class,'automation-checkout-checkoutLink') and contains(@class,'promotion-pop-up-checkout')]").click();
    }

    if(await page.isVisible("//div[@class='card-body bonuses-content']")){
        await page.click("//div[contains(@class, 'next-step-button')]//button[normalize-space()='Continue']");
    }
    await page.reload();
    
    await page.click("//button[normalize-space()='Continue to Payment']");

    await page.click("(//div[@class='form-field']//label)[1]");

    if(await page.isVisible("(//div[@class='form-field']//label)[2]")){
        await page.click("(//div[@class='form-field']//label)[2]");
    }

    await page.click("//button[normalize-space()='Continue']");
    
    await page.waitForTimeout(5000);

    await page.frameLocator("//div[@id='payment-element']//div[@class='__PrivateStripeElement']//iframe")
        .locator("(//div[@class='p-Grid p-CardForm']//input)[1]")
        .fill("4111111111111111");

    await page.frameLocator("//div[@id='payment-element']//div[@class='__PrivateStripeElement']//iframe")
        .locator("(//div[@class='p-Grid p-CardForm']//input)[2]")
        .fill("0126");

    await page.frameLocator("//div[@id='payment-element']//div[@class='__PrivateStripeElement']//iframe")
        .locator("(//div[@class='p-Grid p-CardForm']//input)[3]")
        .fill("153");

    await page.click("//button[contains(@class, 'submit-stripe-payment-button')]"),

    await page.waitForTimeout(3000);

})