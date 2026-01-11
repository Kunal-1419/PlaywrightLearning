import {test,expect, chromium, Page,Browser} from '@playwright/test';
//open app
/* login
find products
logout */

/* login
add product to cart
logout */
//close app
let page: Page;

test.beforeAll('OpenAll', async ({browser}) => {
 console.log('beforeAll: Opening browser & launching application');
 page =await browser.newPage();
 await page.goto('https://demowebshop.tricentis.com/')
})

test.beforeEach('Login Before Each', async ()=>{
    console.log('beforeEach: Starting login process');
    await page.locator('.ico-login').click();
    await page.getByRole('textbox',{name : 'Email:'}).type('sandeep@cloudanalogy.com',{delay : 150})
    await page.getByRole('textbox',{name : 'Password:'}).type('SaNdEEP@2112',{delay : 150})
    await page.locator('.button-1.login-button').click();
    await page.waitForTimeout(6000);
    await page.waitForSelector("//a[contains(text(),'sandeep@cloudanalogy.com')]",{timeout : 5000})
    console.log('beforeEach: Login successful');
})

test.afterEach('Logout After each', async () => {
     console.log('afterEach: Logging out from application');
     await page.locator('.ico-logout').click();
})

test.afterAll('CloseAll', async () => {
 console.log('afterAll: Closing browser page');
 await page.close();
})

test.describe('mygroups', async () => {

    test('Verify Homepage', async () => {
        console.log('Test Started: Verify Homepage');
        const allProduct = await page.locator('.product-grid.home-page-product-grid')
        await expect(allProduct).toBeVisible({timeout : 10000});
        console.log('Test Passed: Homepage verified');
    })

    test('Add Product to cart', async () => {
        console.log('Test Started: Add Product to cart');
        await page.locator("(//input[@class='button-2 product-box-add-to-cart-button'])[2]").click();
        await page.locator("//span[@class='cart-label' and contains(text(),'Shopping cart')]").click();
        const pageTitle = await page.locator('.page-title')
        await expect(pageTitle).toBeVisible({timeout : 10000});
        console.log('Test Passed: Product added to cart and cart page verified');
    })

})
