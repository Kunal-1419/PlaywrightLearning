import { test, expect, Locator } from "@playwright/test"

test("Sauce Demo E2E Flow", async ({ page }) => {

    await test.step("Navigate to sauce demo", async () => {
        await page.goto("https://www.saucedemo.com/");
    })

    await test.step("Login with valid credentials", async () => {
        const usernameInput: Locator = page.locator("#user-name");
        await expect(usernameInput).toBeVisible();
        await expect(usernameInput).toBeEditable();
        await usernameInput.fill("standard_user")
        const passwordInput: Locator = page.locator("#password");
        await expect(passwordInput).toBeVisible();
        await expect(passwordInput).toBeEditable();
        await passwordInput.fill("secret_sauce")
        const loginButton: Locator = page.locator("#login-button");
        await expect(loginButton).toBeVisible();
        await expect(loginButton).toBeEnabled();
        await loginButton.click();
    })

    await test.step("Sort the product from Low to High and add product to cart", async () => {
        const productSortCombobox: Locator = page.locator('.product_sort_container');
        await expect(productSortCombobox).toBeVisible();
        await productSortCombobox.selectOption({ value: 'lohi' });
        const products: Locator = page.locator('//div[@class="inventory_item"]');
        const productCount = await products.count();
        console.log(`Product Count  = ${productCount}`);
        let productAdded: number = 0;
        for (let i = 0; i < productCount; i++) {
            let product = products.nth(i);
            let productPrice: string | null = await product.locator('.inventory_item_price').textContent();

            if (!productPrice) continue;

            let price: number = Number(productPrice.replace("$", ""));
            if (price < 40) {
                const addToBagButton: Locator = product.locator('button:has-text("Add to cart")');
                await expect(addToBagButton).toBeVisible();
                await expect(addToBagButton).toBeEnabled();
                await addToBagButton.click();
                productAdded++;
                console.log(`Added product ${i+1} th with price ${price}`)
            }
        }
        console.log(`Products added = ${productAdded}`);
        // const cartBadge: Locator = page.locator('.shopping_cart_badge');
        // await expect(cartBadge).toHaveText(productAdded.toString());
    })

    await test.step("Navigate to checkout Page and place order", async () => {
        const cartButton: Locator = page.locator('.shopping_cart_link');
        await expect(cartButton).toBeVisible();
        await cartButton.click();
        const checkoutButton: Locator = page.locator('#checkout');
        await expect(checkoutButton).toBeVisible();
        await checkoutButton.click();
        const firstName: Locator = page.locator('#first-name');
        await expect(firstName).toBeVisible();
        await firstName.fill("Mohit");
        await expect(firstName).toHaveValue('Mohit');
        const lastName: Locator = page.locator('#last-name');
        await expect(lastName).toBeVisible();
        await lastName.fill("Gera");
        await expect(lastName).toHaveValue('Gera');
        const postalCode: Locator = page.locator('#postal-code');
        await expect(postalCode).toBeVisible();
        await postalCode.fill("11111");
        await expect(postalCode).toHaveValue('11111');
        const continueButton: Locator = page.locator('#continue');
        await expect(continueButton).toBeVisible();
        await expect(continueButton).toBeEnabled();
        await continueButton.click();
        const finishButton: Locator = page.locator('#finish');
        await expect(finishButton).toBeVisible();
        await expect(finishButton).toBeEnabled();
        await finishButton.click();
    })

    await test.step("Navigate back to Home and Logout", async() =>{
        const backHomeButton :Locator = page.locator('#back-to-products');
        await expect(backHomeButton).toBeVisible();
        await expect(backHomeButton).toBeEnabled();
        await backHomeButton.click();
        const burgerButton : Locator = page.locator('#react-burger-menu-btn');
        await expect(burgerButton).toBeVisible();
        await expect(burgerButton).toBeEnabled();
        await burgerButton.click();
        const logoutButton : Locator = await page.locator('#logout_sidebar_link');
        await expect(logoutButton).toBeVisible();
        await expect(logoutButton).toBeEnabled();
        await logoutButton.click();

    })
})