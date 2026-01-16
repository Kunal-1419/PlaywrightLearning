import { test, expect, chromium } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { HomePage } from "../pages/homePage";
import { cartPage } from "../pages/cartPage";

test("User login - > Add to cart -> verify cart", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();


    await page.goto("https://www.demoblaze.com/index.html");

    // Login Page
    const loginPage = new LoginPage(page);
    await loginPage.clickLoginLink();
    await loginPage.enterUsername("admin");
    await loginPage.enterPassword("admin");
    await loginPage.clickLoginButton();

    page.waitForTimeout(5000);

    // Home Page
    const homePage = new HomePage(page);
    await homePage.addProductToCart("sony xperia z5")
    page.waitForTimeout(5000);
    await homePage.goToCartPage();

    page.waitForTimeout(5000);
    // Cart Page 
    const cart = new cartPage(page);
    const isProductInCart = await cart.validateCart("sony xperia z5");
    expect(isProductInCart).toBe(true);

})