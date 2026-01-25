import { Page, Locator, expect } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";

export class ContactInformationPage extends BasePage {
    readonly emailInput: Locator;
    readonly confirmEmailInput: Locator;
    // readonly languagePreferenceDropdown: Locator;
    readonly mobilePhoneInput: Locator;
    readonly homePhoneInput: Locator;
    readonly acceptPolicyCheckbox: Locator;
    readonly backButton: Locator;
    readonly saveAndContinueButton: Locator;
    readonly mobilePhonePrimaryRadio: Locator;
    readonly homePhonePrimaryRadio: Locator;
    readonly languageDropdownButton: Locator;
    readonly languageDropdownListbox: Locator;
    readonly languageDropdownOptions: Locator;

    constructor(page: Page) {
        super(page)
        logger.info("Agreement Contact Information Page initialized");
        // Email Imput 
        this.emailInput = page.locator('input.automation-cmtAgreementsContactInformation-Email_em__c');
        this.confirmEmailInput = page.locator('.automation-cmtAgreementsContactInformation-confirmEmailAddress');

        // Phone Number Input 
        this.mobilePhoneInput = page.locator('div.slds-form-element__control.slds-grow input[name="0"]');
        this.homePhoneInput = page.locator('div.slds-form-element__control.slds-grow input[name="1"]');

        // Phone Number primary Radio Button
        this.mobilePhonePrimaryRadio = page.locator('lightning-input.automation-cmtAgreementsContactInformation-MobilePhone_ph__c-isPrimary');
        this.homePhonePrimaryRadio = page.locator('lightning-input.automation-cmtAgreementsContactInformation-HomePhone_ph__c-isPrimary');

        // Back and Save & Continue Button 
        this.backButton = page.locator('button.automation-cmtIBCAgreementContactInformation-CMT_Back');
        this.saveAndContinueButton = page.locator('button.automation-cmtIBCAgreementContactInformation-CMT_Save_and_Continue');

        // Accept Policy Checkbox 
        this.acceptPolicyCheckbox = page.locator('lightning-primitive-input-checkbox span.slds-checkbox_faux');

        // Language Preference Dropdown
        this.languageDropdownButton = page.locator('button.slds-combobox__input[role="combobox"]');
        this.languageDropdownListbox = page.locator('div[role="listbox"][data-dropdown-element]');
        this.languageDropdownOptions = page.locator('lightning-base-combobox-item[role="option"]');

    }
    async waitForPageReady(): Promise<void> {
        logger.info("Waiting for Contact Information page to be ready");
        await Promise.all([
            this.emailInput.waitFor({ state: "visible" }),
            this.confirmEmailInput.waitFor({ state: "visible" }),
            this.homePhoneInput.waitFor({ state: "visible" }),
        ]);
    }

    // Clears the email input field.
    async clearEmail(): Promise<void> {
        logger.debug("Clearing email input");
        logger.info("Clearing email input");
        await this.emailInput.clear();
    }

    // Enter Email Input 
    async enterEmail(email: string): Promise<void> {
        logger.step("Entering Email Address");
        logger.debug(`Entering Email ${email}`);
        await this.emailInput.fill(email);
    }

    // Clears the Confirm email input field.
    async clearConfirmEmail(): Promise<void> {
        logger.debug("Clearing confirm email input");
        logger.info("Clearing confirm email input");
        await this.confirmEmailInput.clear();
    }

    // Enter Confirm Email Input 
    async enterConfirmEmail(email: string): Promise<void> {
        logger.step("Entering Confirm Email Address");
        logger.debug(`Entering Confirm Email ${email}`);
        await this.confirmEmailInput.fill(email);
    }

    async enterEmailAndConfirmEmail(email: string): Promise<void> {
        logger.step("Entering Email and Confirm Email fields");

        // Clear and fill Email
        await this.clearEmail();
        await this.emailInput.fill(email);
        await expect(this.emailInput).toHaveValue(email);
        logger.debug(`Email field set to: ${email}`);

        // Clear and fill Confirm Email
        await this.clearConfirmEmail();
        await this.confirmEmailInput.fill(email);
        await expect(this.confirmEmailInput).toHaveValue(email);

        logger.debug(`Confirm Email field set to: ${email}`);
        logger.info("Email and Confirm Email fields filled successfully");
    }

    //  Returns true if Email and Confirm Email fields have the same value
    async areEmailFieldsMatching(): Promise<boolean> {
        const emailValue = await this.emailInput.inputValue();
        const confirmEmailValue = await this.confirmEmailInput.inputValue();

        const isMatch = emailValue === confirmEmailValue;

        logger.debug(`Verifying Email fields match: Email='${emailValue}', Confirm='${confirmEmailValue}', Match=${isMatch}`);
        logger.info(`Verifying Email fields match , Match=${isMatch}`);

        return isMatch;
    }


    // Returns true if Language dropdown is visible
    async isLanguageDropdownVisible(): Promise<boolean> {
        logger.info("Verifying Language dropdown is visible");
        return await this.languageDropdownButton.isVisible();
    }

    // Returns true if Language dropdown is enabled
    async isLanguageDropdownEnabled(): Promise<boolean> {
        logger.info("Verifying Language dropdown is enabled");
        const ariaDisabled = await this.languageDropdownButton.getAttribute("aria-disabled");
        return ariaDisabled !== "true";
    }

    // Opens Language dropdown
    async openLanguageDropdown(): Promise<void> {
        logger.step("Opening Language dropdown");
        if (!(await this.isLanguageDropdownOpen())) {
            await this.languageDropdownButton.click();
            await this.languageDropdownListbox.waitFor({ state: "visible" });
        }
    }

    // Returns true if Language dropdown is open
    async isLanguageDropdownOpen(): Promise<boolean> {
        logger.info("Verifying Language dropdown is open");
        return await this.languageDropdownListbox.isVisible();
    }

    // Returns currently selected language text
    async getSelectedLanguage(): Promise<string> {
        logger.info("Fetching selected language");
        const text = await this.languageDropdownButton.textContent();
        return text?.trim() || "";
    }

    // Selects a language from dropdown
    async selectLanguage(language: string): Promise<void> {
        logger.step(`Selecting language: ${language}`);

        await this.openLanguageDropdown();

        const option = this.languageDropdownOptions.filter({
            hasText: new RegExp(`^${language}$`, "i")
        });

        const count = await option.count();

        if (count === 0) {
            await this.languageDropdownButton.press("Escape");
            throw new Error(
                `Language '${language}' not found in Language dropdown.`
            );
        }

        await option.first().click({ force: true });

        // Wait until dropdown closes
        await expect
            .poll(() => this.isLanguageDropdownOpen())
            .toBe(false);
    }

    // Returns true if expected language is selected
    async isLanguageSelected(expected: string): Promise<boolean> {
        logger.info(`Verifying selected language is '${expected}'`);
        const selected = await this.getSelectedLanguage();
        return selected.toLowerCase() === expected.toLowerCase();
    }


    // Verify Mobile Phone Field is Disabled 
    async isMobilePhoneDisabled(): Promise<boolean> {
        logger.info("Verifying Phone Number Is Disabled");
        return await this.mobilePhoneInput.isDisabled();
    }

    // Returns true if Home Phone field is visible
    async isHomePhoneVisible(): Promise<boolean> {
        logger.info("Verifying Home Phone field is visible");
        return await this.homePhoneInput.isVisible();
    }

    // Returns true if Home Phone field is enabled
    async isHomePhoneEnabled(): Promise<boolean> {
        logger.info("Verifying Home Phone field is enabled");
        return await this.homePhoneInput.isEnabled();
    }


    // Enter Home Phone Number 
    async enterHomePhone(phone: string): Promise<void> {
        logger.step("Entering Home Phone ");
        logger.debug(`Entering Phone : ${phone}`);
        await this.homePhoneInput.fill(phone);
    }

    // Verify A Lightning radio is  selected if the host element  contains the 'checked' attribute 
    private async isLightningPrimarySelected(locator: Locator): Promise<boolean> {
        await locator.waitFor({ state: "attached" });
        const checkedAttr = await locator.getAttribute("checked");
        return checkedAttr !== null;
    }

    // Select Mobile Phone  As Primary And Verify If Home Number Is not selected 
    async selectMobilePhoneAsPrimaryAndVerifyUI(): Promise<void> {
        logger.step("Selecting Mobile Phone As Primary");

        const isSelected = await this.isLightningPrimarySelected(this.mobilePhonePrimaryRadio);

        if (!isSelected) {
            logger.step("Clicking Mobile Phone Primary Radio");
            await this.mobilePhonePrimaryRadio.click({ force: true });
        }

        logger.info("Verifying Mobile Phone Primary is selected");
        await expect
            .poll(() => this.isLightningPrimarySelected(this.mobilePhonePrimaryRadio))
            .toBe(true);

        logger.info("Verifying Home Phone is NOT selected");
        await expect
            .poll(() => this.isLightningPrimarySelected(this.homePhonePrimaryRadio))
            .toBe(false);
    }

    // Select Home Phone As Primary And Verify If Mobile Phone Is not selected 
    async selectHomePhoneAsPrimaryAndVerifyUI(): Promise<void> {
        logger.step("Selecting Home Phone As Primary");

        const isSelected = await this.isLightningPrimarySelected(this.homePhonePrimaryRadio);

        if (!isSelected) {
            logger.step("Clicking Home Phone Primary Radio");
            await this.homePhonePrimaryRadio.click({ force: true });
        }

        logger.info("Verifying Home Phone is selected");
        await expect
            .poll(() => this.isLightningPrimarySelected(this.homePhonePrimaryRadio))
            .toBe(true);

        logger.info("Verifying Mobile Phone is NOT selected");
        await expect
            .poll(() => this.isLightningPrimarySelected(this.mobilePhonePrimaryRadio))
            .toBe(false);
    }

    // Accept Policy Checkbox , Verify if its already checked
    async acceptPolicy(): Promise<void> {
        logger.step("Accepting Terms and Conditions policy checkbox");
        logger.info("Verifying if policy checkbox is already checked");

        const isChecked = await this.isPolicyAccepted();

        if (!isChecked) {
            logger.step("Checking the policy checkbox");
            await this.acceptPolicyCheckbox.check();
        } else {
            logger.info("Policy checkbox is already checked, no action needed");
        }
    }

    // Decline Policy Checkbox , Verify if already checked or not 
    async declinePolicy(): Promise<void> {
        logger.step("Unchecking policy checkbox");
        const isChecked = await this.isPolicyAccepted();
        if (isChecked) {
            await this.acceptPolicyCheckbox.uncheck();
            logger.info("Policy checkbox was checked, now unchecked");
        } else {
            logger.info("Policy checkbox is already unchecked, no action needed");
        }
    }


    // Returns true if policy is accepted 
    async isPolicyAccepted(): Promise<boolean> {
        logger.info("Verifying Terms and Condition checkbox is checked");
        return await this.acceptPolicyCheckbox.isChecked();
    }

    // Return True if Policy is Declined 
    async isPolicyDeclined(): Promise<boolean> {
        logger.info("Verifying Terms and Condition checkbox is unchecked");
        return !(await this.acceptPolicyCheckbox.isChecked());
    }

    // Click Save And Continue  Button 
    async clickSaveAndContinue(): Promise<void> {
        logger.step("Clicking Save And Continue Button");
        await this.saveAndContinueButton.click();
    }

    // Verify if Save And Continue Button is Enabled 
    async isSaveAndContinueEnabled(): Promise<boolean> {
        logger.info("Verifying Save And Continue Button Is Enabled");
        return await this.saveAndContinueButton.isEnabled();
    }

    // Click Back Button 
    async clickBack(): Promise<void> {
        logger.step("Clicking Back Button");
        await this.backButton.click();
    }

    // Verify Back Button Is Enabled 
    async isBackEnabled(): Promise<boolean> {
        logger.info("Verifying Back Button Is Enabled");
        return await this.backButton.isEnabled();
    }
}

