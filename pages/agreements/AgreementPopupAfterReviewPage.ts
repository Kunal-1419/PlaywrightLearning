import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";
 
export class AgreementPopupAfterReviewPage extends BasePage {
    // Locators
    readonly sumbitButton!: Locator;
    readonly heading!: Locator;
    readonly popUptText!: Locator;
    readonly popUpImage!: Locator;
    readonly iframeScroll!: Locator;
 
    constructor(page: Page) {
        super(page);
        this.heading = page.locator("//strong[normalize-space()='YOU ARE ALMOST THERE!']");
        this.sumbitButton = page.locator("//a[@class='popup-anchor automation-cmtCustomSplashPopup-individualPopup-tiled-layout-CTAUrl1']");
        this.popUptText = page.locator("//span[contains(text(),'You have completed your')]");
        this.popUpImage = page.locator("//img[@class='tiledPopup automation-cmtCustomSplashPopup-individualPopup-tiled-layout-image']");
        this.iframeScroll = page.locator('.slds-col.slds-grid.slds-grid_vertical.tilePopupText');
    }
 
    async verifyPopupImage() {
        logger.step('Verify popup image is displayed');
        await expect(this.popUpImage).toBeVisible({ timeout: 20000 });
        logger.info('Popup image is displayed successfully');
    }
 
    async verifyIframeVisibilityAndScroll() {
        logger.step('Verify iframe is visible and scrollable');
        await expect(this.iframeScroll).toBeVisible();
        logger.info('Iframe is visible on the popup');
        await this.iframeScroll.scrollIntoViewIfNeeded();
        logger.info('Iframe content scrolled successfully');
    }
 
    async verifyHeadingAndText() {
        logger.step('Verify popup heading and text');
        await expect(this.popUptText).toBeVisible();
        logger.info('Popup text is displayed successfully');
        await expect(this.heading).toBeVisible();
        logger.info('Popup heading is displayed successfully');
    }
 
    async clickOnSubmitButton() {
        logger.step('Verify submit button is enabled and clickable');
        await expect(this.sumbitButton).toBeEnabled();
        await this.sumbitButton.click();
        logger.info('Submit button clicked successfully');
    }
 
    async waitForPageReady(): Promise<void> {
         await this.page.waitForLoadState("domcontentloaded"); }
 
}