import { expect, Locator,Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";


export class AgreementReviewPage extends BasePage {
    readonly reviewLabel: Locator;
    readonly confirmationCheckbox : Locator;
    readonly selectStartupOptionsButton : Locator;

    constructor(page: Page){
        super(page);
        logger.debug('Agreement Review Page initialized');
        this.reviewLabel = page.locator("//div[contains(@class,'IBCAgreementReviewPage')]");
        this.confirmationCheckbox = page.locator("//lightning-input[contains(@class,'accurateInfo')]//span[contains(@class,'checkbox_faux')]");
        this.selectStartupOptionsButton = page.locator("//button[contains(@class,'starterButton')]");
    }

    /**
     * This method waits for the Review Label to be visible.
     */
    async waitForPageReady(): Promise<void> {
        await this.waitForVisible(this.reviewLabel);
    }


    /**
     * This method confirms confirmation checkbox
     * is visible , unchecked 
     * and then clicks on it.
     */
    async clickOnConfirmationCheckbox(){
        await expect(this.confirmationCheckbox).toBeVisible();
        await expect(this.confirmationCheckbox).not.toBeChecked();
        await this.confirmationCheckbox.check();
    }


    /**
     * This method confirms Select Startup Options button 
     * is enable and then clicks on it.
     */
    async clickOnSelectStartupOptionsButton(){
        await this.safeClick(this.selectStartupOptionsButton, "Select Startup Options button");
    }
    
}