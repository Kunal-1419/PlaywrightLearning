import { test, expect, chromium } from "@playwright/test";
import { ConversionUtils, DataGenerator, DateUtils, SoftAssert } from "pw_ca_playwright_utils";

test("Order Placement By CSR", async() => {

    // test.setTimeout(60*1000);

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const softAssert = new SoftAssert(page);

    await page.goto("https://int-na02.order.marykayintouch.com/on/demandware.store/Sites-marykayintouch-us-Site/en_US/Login-Show");
    await page.locator("#login-form-email").fill("1E5B503A-27F6-4699-A67C-F014AF2F503D");
    await page.locator("#login-form-password").fill("Mk_12345");
    await Promise.all([
        page.waitForNavigation(),
        page.click("//button[contains(@class, 'automation-login-loginSubmit')]")
    ]);

    await softAssert.expect(
        async () => {
            await expect(page).toHaveURL("/home/");
        }, 
        "Navigated to Home page"
    );

    await page.goto("https://int-na02.order.marykayintouch.com/account?lang=en_US&registration=false");
    await softAssert.expect(
        async () => {
            await expect(page).toHaveURL("/account/");
        }, 
        "Navigated to Account page"
    );

    await Promise.all([
        page.waitForNavigation(),
        page.click("(//a[@class='text-success'])[7]")
    ]);

    await Promise.all([
        page.waitForNavigation(),
        page.click("a[href='/on/demandware.store/Sites-marykayintouch-us-Site/en_US/CSR-OrderEntry?orderType=1&consultantNumber=9098TZ&__Subsidiary__=US']")
    ]);

    const SKUInputBox = page.locator("//input[@id='itemNumber']");
    await SKUInputBox.click();
    await SKUInputBox.fill("10099973");
    await SKUInputBox.press('Enter');

    const SKUQtyBox = page.locator("//input[@id='itemQuantity']");
    await SKUQtyBox.click();
    await SKUQtyBox.fill(ConversionUtils.intToString(DataGenerator.randomInt(1, 10)));
    await SKUQtyBox.press('Enter');

    await Promise.all([
        page.waitForNavigation(),
        page.click("//a[contains(@class, 'automation-csrOrderEntry-nextLink')]")
    ]);

    await Promise.all([
        page.waitForNavigation(),
        page.click("//button[contains(@class, 'submit-shipping')]")
    ]);

    const Total1 = await page.locator("(//span[@class='calculatedTotalDue '])[2]").innerText();
    const Total2 = await page.locator("//input[@id='cc-amount-stripe']").inputValue();

    await softAssert.toBe(Total1.replace('$', ''), Total2);

    await page.click("//button[@id='stripeMC-credit-pay']");

    const frame = page.frameLocator("//div[@id='payment-element']//div[@class='__PrivateStripeElement']//iframe");
    await frame.locator("//input[@id='Field-numberInput']").fill("4242424242424242");
    await frame.locator("//input[@id='Field-expiryInput']").fill("0236");
    await frame.locator("//input[@id='Field-cvcInput']").fill("789");

    await Promise.all([
        page.waitForNavigation(),
        page.click("//button[contains(@class, 'submit-stripe-payment-button')]")
    ]);

    const OrderDate = await page.locator("(//span[contains(@class, 'order-details-value')])[2]").innerText();
    const TodayDate = DateUtils.today();
    const [year, month, day] = TodayDate.split('-');
    const finalTodayDate = `${month}/${day}/${year}`;

    DateUtils.isSameDate(OrderDate, finalTodayDate);

});
