import { Locator,Page } from "@playwright/test";

export class PxpPage{
    readonly page: Page;
    readonly addToBag: Locator;
    readonly checkout: Locator;

    constructor(page:Page){
        this.page = page;
        this.addToBag = page.getByRole('button', { name: 'Add To Bag' });
        this.checkout = page.getByRole('button', { name: 'Checkout' });
    }
}