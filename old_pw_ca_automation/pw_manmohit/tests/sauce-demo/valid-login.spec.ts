import { test, expect } from '@playwright/test'

test('valid login', async ({ page }) => {
    //open url
    await test.step('open url', async () => {
        await page.goto("https://www.saucedemo.com")
    })

    //enter valid credentials
    await test.step('enter valid credentails', async () => {
        await page.locator('[data-test="username"]').click()
        await page.locator('[data-test="username"]').fill('standard_user')
        await page.locator('[data-test="password"]').click()
        await page.locator('[data-test="password"]').fill('secret_sauce')
    })

    //click on login button
    await test.step('click on login button', async () => {
        await page.locator('[data-test="login-button"]').click()
    })

    //verify that homepage has opened
    await test.step('verify home page has loaded', async () => {
        await expect(page.locator('[data-test="title"]')).toContainText("Products");
    })


})