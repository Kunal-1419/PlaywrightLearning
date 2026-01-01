import { Locator,Page } from "@playwright/test";

export class PLP{
    readonly page:Page;
    readonly productImage: Locator;

    constructor(page:Page){
        this.page = page;
        this.productImage = page.locator('(//div[contains(@class,"product")]//a[contains(@class,"image-link")])[2]');
    }
}