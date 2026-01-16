import { Page, Locator } from "@playwright/test";

export class HomePage {
    //   Locator 
    private readonly page: Page;
    private readonly productList: Promise<Array<Locator>>;
    private readonly addToCart: Locator;
    private readonly cartButton: Locator;

    // Constructor 
    constructor(page: Page) {
        this.page = page;
        this.productList = page.locator("div.card-block> h4.card-title > a").all();
        this.addToCart = page.locator('a:has-text("Add to cart")');
        this.cartButton = page.locator('a.nav-link:has-text("Cart")');
    }
    // methods 

    async addProductToCart(name: string) {
        let productElements = this.productList;
        for (let product of await productElements) {
            const productName = await product.textContent();

            if (productName?.trim().toLowerCase() === name.toLowerCase()) {
                await product.click();
                break;
            }
        }

        await this.addToCart.click();

        this.page.once('dialog', async (dialog) => {
            if (dialog.message().includes("added")) {
                await dialog.accept();
            }
        })
    }
    async goToCartPage() {
        await this.cartButton.click();
    }
}