import {Page, Locator} from '@playwright/test'

export class HomePage {
    readonly page: Page;
    readonly navLinkAccountSettings: Locator;
    readonly navLinkNewProducts: Locator;
    readonly navProductsMenu: Locator;
    readonly navLinkMakeup: Locator;
    readonly navLinkBodySun: Locator;
    readonly navLinkFragrance: Locator;
    readonly navLinkMen: Locator;
    readonly navLinkGifts: Locator;
    readonly shopAllProducts: Locator;
    readonly continueToSite: Locator;
    readonly shopMySite: Locator;

    constructor(page:Page){
        this.page = page;

        this.navLinkAccountSettings = page.getByRole('button', { name: 'Login to your account' });
        this.navLinkBodySun = page.getByRole('button', { name: 'Body & Sun' });
        this.navLinkNewProducts = page.getByRole('link', { name: 'New Products' });
        this.navLinkFragrance = page.getByRole('button', { name: 'Fragrance' });
        this.navLinkGifts = page.getByRole('link', { name: 'Gifts' });
        this.navLinkMakeup = page.getByRole('button', { name: 'Makeup' });
        this.navLinkMen = page.getByRole('button', { name: 'Men\'s' });
        this.navProductsMenu = page.locator('(//ul[contains(@class,"navbar-nav")]/li)[2]');
        this.shopAllProducts = page.locator('(//li[contains(@class,"shop-all-cat-left")]//a[contains(@id,"skincare")])[1]');
        this.continueToSite = page.getByRole('button', { name: 'Continue To Site' });
        this.shopMySite = page.getByRole('link', { name: 'Shop My Site' })
    }

    async goto(){
        await this.page.goto('https://uat-na04.shop.marykay.com/');
    }
    async clickOnContinueToSite(){
        await this.continueToSite.click();
    }

}