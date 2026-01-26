import { Locator, Page } from '@playwright/test';
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";
import { RandomUtils } from "../../utils/random/random.utils";


export class AgreementsPersonalInformationPage extends BasePage {

    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly genderInput: Locator;
    readonly dobInput: Locator;
    readonly saveAndContinueButton: Locator;
    readonly backButton: Locator;
    

    constructor(page: Page) {
        super(page);
        logger.debug("AgreementsPersonalInformationPage initialized");

        // First Name
        this.firstNameInput = page.locator("//input[contains(@class,'FirstName_t__c')]");

        // Middle Name
        this.middleNameInput = page.locator("//input[contains(@class,'MiddleName_t__c')]");

        // Last Name
        this.lastNameInput = page.locator("//input[contains(@class,'LastName_t__c')]");

        // Gender (typeahead / dropdown)
        this.genderInput = page.locator("//button[contains(@class,'slds-combobox__input-value')]");

        // Date of Birth
        this.dobInput = page.locator("//div[contains(@class,'slds-input-has-icon_right')]//input");

        // Save and Continue
        this.saveAndContinueButton = page.locator("//button[contains(@class,'Save_and_Continue')]");

        // Back Button
        this.backButton = page.locator("//button[contains(@class,'AgreementsPersonalInformation-CMT_Back')]");

    }

    async waitForPageReady(): Promise<void> {
        logger.info("Waiting for Personal Information page to be ready");
        await Promise.all([
            this.firstNameInput.waitFor({ state: "visible" }),
            this.middleNameInput.waitFor({ state: "visible" }),
            this.lastNameInput.waitFor({ state: "visible" }),
            this.genderInput.waitFor({ state: "visible" }),
            this.dobInput.waitFor({ state: "visible" }),
            this.saveAndContinueButton.waitFor({ state: "visible" }),
            this.backButton.waitFor({state: "visible"}),
        ]);
    }

    async fillCompletePersonalInformation(): Promise<void> {
        const randomFirstName = `FN_${RandomUtils.getRandomName()}`;
        const randomMiddleName = `MN_${RandomUtils.getRandomName()}`;
        const randomLastName = `LN_${RandomUtils.getRandomName()}`;        
        await this.firstNameInput.fill(randomFirstName);
        logger.info(`Entered First name : ${randomFirstName}`);
        await this.middleNameInput.fill(randomMiddleName);
        logger.info(`Entered Middle name : ${randomMiddleName}`);
        await this.lastNameInput.fill(randomLastName);
        logger.info(`Entered Last name : ${randomLastName}`);
        await this.selectGender("Female");
        logger.info('Selected Gender : Female')
        await this.fillDateOfBirth("01/01/1995");
        logger.info('Entered DOB : 01/01/1995')
    }

    private async selectGender(value: string): Promise<void> {
        await this.genderInput.focus();
        await this.page.keyboard.type(value);

        try {
            const genderOption = this.page.getByText(`${value}`, { exact: true });
            await genderOption.waitFor({ state: "visible" });
            await genderOption.click();
        } catch (error) {
            logger.warn(`Invalid Gender value, selecting default value`);
            await this.page.getByText("Female", { exact: true }).click();
        }
    }

    private async fillDateOfBirth(value: string): Promise<void> {
        await this.dobInput.fill(value);
    }

    async savePersonalInfoAndContinue(): Promise<void> {
        await this.saveAndContinueButton.click();
        logger.info('Saving Personal Informaiton and Continue...')
    }
}
