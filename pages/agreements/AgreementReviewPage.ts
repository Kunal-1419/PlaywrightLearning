import { expect, Locator,Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";


export class AgreementReviewPage extends BasePage {
    readonly reviewLabel: Locator;
    readonly confirmationCheckbox : Locator;
    readonly selectStartupOptionsButton : Locator;
    readonly recruiterInfoElements: {
        fullName: Locator,
        country: Locator,
        city:Locator,
        zipCode: Locator,
        state:Locator
    }
    readonly personalInformationElements:{
        firstName:Locator,
        middleName:Locator,
        lastName:Locator,
        gender:Locator,
        dateOfBirth:Locator
    }

    constructor(page: Page){
        super(page);
        logger.info('Agreement Review Page initialized');
        this.reviewLabel = page.locator("//div[contains(@class,'IBCAgreementReviewPage')]");
        this.confirmationCheckbox = page.locator("//lightning-input[contains(@class,'accurateInfo')]//span[contains(@class,'checkbox_faux')]");
        this.selectStartupOptionsButton = page.locator("//button[contains(@class,'starterButton')]");
        this.recruiterInfoElements = {
            fullName : page.locator("//input[contains(@class,'recruiter-name')]"),
            city : page.locator("//input[contains(@class,'mailingcity')]"),
            zipCode: page.locator("//input[contains(@class,'mailingpostalcode')]"),
            country: page.locator("//input[contains(@class,'mailingcountry')]"),
            state: page.locator("//input[contains(@class,'mailingstate')]")
        }
        this.personalInformationElements = {
            firstName: page.locator("//input[contains(@class,'FirstName')]"),
            middleName: page.locator("//input[contains(@class,'MiddleName')]"),
            lastName: page.locator("//input[contains(@class,'LastName')]"),
            gender : page.locator("//label[contains(@class,'Gender')]/following-sibling::div//button"),
            dateOfBirth:page.locator("//label[contains(@class,'Birthdate')]/following-sibling::div//input")
        }

    }

    /**
     * This method waits for the Review Label to be visible.
     */
    async waitForPageReady(): Promise<void> {
        logger.info("Waiting for the Review label element to be visible.");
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
        logger.info("Check the confirmation checkbox");
        await this.confirmationCheckbox.check();
    }


    /**
     * This method confirms Select Startup Options button 
     * is enable and then clicks on it.
     */
    async clickOnSelectStartupOptionsButton(){
        logger.info("Click on Select Startup Options button");
        await this.safeClick(this.selectStartupOptionsButton, "Select Startup Options button");
    }
    
}