import { Page, Locator, expect } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";
 
export class AgreementsCommerceCartPage extends BasePage {
    // ===== Locators =====
    readonly CommerceHeading!: Locator;
    readonly submitHeading!: Locator;
    readonly logouLink!: Locator;
    readonly maryKayEstartHeading!: Locator;
    readonly languageBanner!: Locator;
    readonly starterKit!: Locator;
    readonly quickview!: Locator;
    readonly selectbutton!: Locator;
    readonly pdfview!: Locator;
    readonly closepdfview!: Locator;
    readonly continue!: Locator;
 
    constructor(page: Page) {
        super(page);
        logger.info("Commerce Page initialized");
 
        this.submitHeading = page.locator(""); // kept as-is
 
        this.CommerceHeading = page.locator(
            ".home-logo"
        );
 
        this.logouLink = page.locator("//div[@class='header-options']/a");
        this.maryKayEstartHeading = page.locator("//div[@class='content-asset']/h1");
 
        this.languageBanner = page.locator(
            "//div[contains(@class,'content-asset') and contains(.,'Please choose the option with your preferred language')]"
        );
 
     
        this.starterKit = page.locator(".col-6.col-md-4.item");
 
        this.quickview = page.locator(".quickview.btn.btn-outline-secondary.btn-sm.lockable-btn");
        this.selectbutton = page.locator(".custom-control-label");
        this.pdfview = page.locator('.product-quickview.product-standard.product-wrapper.product-detail.product.clearfix')
        this.closepdfview = page.locator("//button[@class='close pull-right']");
        this.continue =page.locator('.btn.btn-secondary.submit');
    }
 
    async verifyCommerceTitle(): Promise<void> {
        logger.step("Verifying the heading of MK and logout link");
        await expect(this.CommerceHeading).toBeVisible();
        await expect(this.logouLink).toBeVisible();
    }
 
    async verifyMaryKayEstartHeading(): Promise<void> {
        logger.step("Verifying MaryKay Estart link and language Banner");
        await expect(this.maryKayEstartHeading).toBeVisible();
        await expect(this.languageBanner).toBeVisible();
    }
 
    async selectRandomStarterKit(): Promise<void> {
        logger.step("Selecting random starter kit and opening quick view");
 
        await this.starterKit.first().waitFor({ state: "visible" });
 
        const count = await this.starterKit.count();
        expect(count).toBeGreaterThan(0);
        logger.info(`Starter kit count: ${count}`);
 
        const randomIndex = Math.floor(Math.random() * count);
        logger.info(`Random product index selected: ${randomIndex}`);
 
        await this.starterKit.nth(randomIndex).hover();
 
        const quickView = this.quickview.nth(randomIndex);
        await expect(quickView).toBeVisible();
        await quickView.click();
        logger.step('Open PPD page of choosen product')
 
 
       
       
        await expect(this.pdfview).toBeVisible();
 
        await this.closepdfview.waitFor({ state: "visible" });
        await this.closepdfview.click();
        logger.step('Closed PDP page overview')
 
        await expect(this.selectbutton.nth(randomIndex)).toBeVisible();
        await this.selectbutton.nth(randomIndex).click();
        logger.step('Clicked on select button')
    }
 
    async verifyContinueAndSelect(): Promise<void> {
        logger.info('Verifying the continue button is enabled')
        await expect(this.continue).toBeEnabled();
        await this.continue.click();
        logger.step('Clicked on continue button')
       
    }
 
    async waitForPageReady(): Promise<void> {
        await this.page.waitForLoadState("domcontentloaded");
    }
}