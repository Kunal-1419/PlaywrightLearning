import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";
import { count } from "node:console";

 type YesOrNoLocators = {
        yes: Locator;
        no : Locator;
    };

export class AgreementReviewPage extends BasePage {
    readonly reviewLabel: Locator;
    readonly confirmationCheckbox: Locator;
    readonly selectStartupOptionsButton: Locator;
    readonly recruiterInfoElements: {
        fullName: Locator,
        country: Locator,
        city: Locator,
        zipCode: Locator,
        state: Locator
    }
    readonly personalInformationElements: {
        firstName: Locator,
        middleName: Locator,
        lastName: Locator,
        gender: Locator,
        dateOfBirth: Locator
    }
    readonly addressInfoElements: {
        Street: Locator,
        aptBldgSuite: Locator,
        city: Locator,
        state: Locator,
        zipCode: Locator,
        country: Locator
    }

    readonly contactInfoElements: {
        email: Locator,
        confirmEmail: Locator,
        languagePreference: Locator,
        mobilePhone: Locator,
        homePhone: Locator,
        isMobilePhonePrimary: Locator,
        isHomePhonePrimary: Locator,
        mkNewscheckbox: Locator,
    }
   
    readonly additionalInformationElements: {
        hasBeenMKIbc: YesOrNoLocators;
        marriedToCurrentMKIbc: YesOrNoLocators;
        relativeInMkcorp: YesOrNoLocators;
        category: Locator
    }

    readonly legalNoticesElements: {
        consentStatusCheckbox: Locator,
        repurchasePolicyCheckbox: Locator,
        termsOfUseCheckbox : Locator,
        ssnCheckbox : Locator


    }
    constructor(page: Page) {
        super(page);
        logger.info('Agreement Review Page initialized');
        this.reviewLabel = page.locator("//div[contains(@class,'IBCAgreementReviewPage')]");
        this.confirmationCheckbox = page.locator("//lightning-input[contains(@class,'accurateInfo')]//span[contains(@class,'checkbox_faux')]");
        this.selectStartupOptionsButton = page.locator("//button[contains(@class,'starterButton')]");
        this.recruiterInfoElements = {
            fullName: page.locator("//input[contains(@class,'recruiter-name')]"),
            city: page.locator("//input[contains(@class,'mailingcity')]"),
            zipCode: page.locator("//input[contains(@class,'mailingpostalcode')]"),
            country: page.locator("//input[contains(@class,'mailingcountry')]"),
            state: page.locator("//input[contains(@class,'mailingstate')]")
        }
        this.personalInformationElements = {
            firstName: page.locator("//input[contains(@class,'FirstName')]"),
            middleName: page.locator("//input[contains(@class,'MiddleName')]"),
            lastName: page.locator("//input[contains(@class,'LastName')]"),
            gender: page.locator("//label[contains(@class,'Gender')]/following-sibling::div//button"),
            dateOfBirth: page.locator("//label[contains(@class,'Birthdate')]/following-sibling::div//input")
        }
        this.addressInfoElements = {
            Street: page.locator("//lightning-input-field[contains(@class,'StreetLine1')]//input"),
            aptBldgSuite: page.locator("//lightning-input-field[contains(@class,'StreetLine2')]//input"),
            city: page.locator("//lightning-input-field[contains(@class,'City')]//input"),
            state: page.locator("//lightning-input[contains(@class,'State')]//input"),
            zipCode: page.locator("//lightning-input-field[contains(@class,'PostalCode')]//input"),
            country: page.locator("//lightning-combobox[contains(@class,'Country')]//button")
        }

        this.contactInfoElements = {
            email: page.locator("//input[contains(@class,'emailInput')]"),
            confirmEmail: page.locator("//input[contains(@class,'confirmEmailInput')]"),
            languagePreference: page.locator("//lightning-combobox[contains(@class,'Language')]//button"),
            mobilePhone: page.locator("(//lightning-input[contains(@class,'MobilePhone')]//input)[1]"),
            homePhone: page.locator("(//lightning-input[contains(@class,'HomePhone')]//input)[1]"),
            isMobilePhonePrimary: page.locator("//lightning-input[contains(@class,'MobilePhone') and contains(@class,'isPrimary')]//span[contains(@class,'radio_faux')]"),
            isHomePhonePrimary: page.locator("//lightning-input[contains(@class,'HomePhone') and contains(@class,'isPrimary')]//span[contains(@class,'radio_faux')]"),
            mkNewscheckbox: page.locator("//lightning-input[contains(@class,'SMSPreference')]//span[contains(@class,'checkbox_faux')]")
        }

        this.additionalInformationElements = {
            hasBeenMKIbc: {
                yes : page.locator("//lightning-radio-group[contains(@class,'IsFormerMKConsultant')]//span[text()='Yes']/ancestor::span/input"),
                no : page.locator("//lightning-radio-group[contains(@class,'IsFormerMKConsultant')]//span[text()='No']/ancestor::span/input")
            },
            marriedToCurrentMKIbc : {
                yes : page.locator("//lightning-radio-group[contains(@class,'HasSpouseMKConsultant')]//span[text()='Yes']/ancestor::span/input"),
                no : page.locator("//lightning-radio-group[contains(@class,'HasSpouseMKConsultant')]//span[text()='No']/ancestor::span/input")
            },
            relativeInMkcorp : {
                yes : page.locator("//lightning-radio-group[contains(@class,'HasRelativesWorkingAtMK')]//span[text()='Yes']/ancestor::span/input"),
                no : page.locator("//lightning-radio-group[contains(@class,'HasRelativesWorkingAtMK')]//span[text()='No']/ancestor::span/input")
            },
            category : page.locator("//lightning-combobox[contains(@class,'Ethnicity')]//button")
        }

        this.legalNoticesElements = {
            consentStatusCheckbox : page.locator("(//lightning-input[contains(@class,'consentStatusCheckbox')]//span[contains(@class,'checkbox_faux')])[1]"),
            repurchasePolicyCheckbox : page.locator("(//lightning-input[contains(@class,'consentStatusCheckbox')]//span[contains(@class,'checkbox_faux')])[2]"),
            termsOfUseCheckbox : page.locator("(//lightning-input[contains(@class,'consentStatusCheckbox')]//span[contains(@class,'checkbox_faux')])[3]"),
            ssnCheckbox : page.locator("(//lightning-input[contains(@class,'consentStatusCheckbox')]//span[contains(@class,'checkbox_faux')])[4]")
        }

    }

    /**
     * This method waits for the Review Label to be visible.
     */
    async waitForPageReady(): Promise<void> {
        logger.step("waitForPageReady method is executing");
        await this.waitForVisible(this.reviewLabel);
        logger.info("waitForPageReady method executed successfully and review page is visible");
    }


    /**
     * This method confirms confirmation checkbox
     * is visible , unchecked 
     * and then clicks on it.
     */
    async clickOnConfirmationCheckbox() {
        logger.step("clickOnConfirmationCheckbox method is executing")
        await expect(this.confirmationCheckbox).toBeVisible();
        await expect(this.confirmationCheckbox).not.toBeChecked();
        await this.confirmationCheckbox.check();
        logger.info("clickOnConfirmationCheckbox method executed successfully and confirmation checkbox is checked.");
    }


    /**
     * This method confirms Select Startup Options button 
     * is enable and then clicks on it.
     */
    async clickOnSelectStartupOptionsButton() {
        logger.step("clickOnSelectStartupOptionsButton method is executing")
        await this.safeClick(this.selectStartupOptionsButton, "Select Startup Options button");
        logger.info("clickOnSelectStartupOptionsButton method executed successfully and Startup Options button clicked");
    }

    /**
     * This method confirms if Select StartUp Options is Enabled or not
     */
    async isSelectStartUpButtonEnabled(){
        await expect(this.selectStartupOptionsButton).toBeEnabled();
    }

    /**
     * This method returns Recruiter information
     * @returns recruiter details object
     */
    async getRecruiterDetails(){
        logger.step("getRecruiterDetails method is executing");
        const recruiterFullName = await this.recruiterInfoElements.fullName.innerText();
        const recruiterCity = await this.recruiterInfoElements.city.innerText();
        const recruiterCountry = await this.recruiterInfoElements.country.innerText();
        const recruiterState = await this.recruiterInfoElements.state.innerText();
        const recruiterZipCode = await this.recruiterInfoElements.zipCode.innerText();
        const recruiterAllDetails =  {recruiterFullName,recruiterCity,recruiterCountry,recruiterState,recruiterZipCode};
        logger.info(`getRecruiterDetails method executed successfully and returned this data : ${JSON.stringify(recruiterAllDetails)} `);
        return recruiterAllDetails;
    }

    /**
     * This method returns Personal info of IBC
     * @returns all personal info object
     */
    async getPersonalInfo(){
        logger.step("getPersonalInfo method is executing")
        const firstName = await this.personalInformationElements.firstName.innerText();
        const middleName = await this.personalInformationElements.middleName.innerText();
        const lastName = await this.personalInformationElements.lastName.innerText();
        const dateOfBirth = await this.personalInformationElements.dateOfBirth.innerText();
        const gender = await this.personalInformationElements.gender.innerText();
        const personalInfo = {firstName,middleName,lastName,dateOfBirth,gender};
        logger.info(`getPersonalInfo method executed successfully and returned this data : ${JSON.stringify(personalInfo)} `);
        return personalInfo;
    }
    
    /**
     * This method returns all Address information of IBC
     * @returns all address info object
     */
    async getAddressInfo(){
        logger.step("getAddressInfo method is executing");
        const street = await this.addressInfoElements.Street.innerText();
        const aptBldgSuite = await this.addressInfoElements.aptBldgSuite.innerText();
        const city = await this.addressInfoElements.city.innerText();
        const country = await this.addressInfoElements.country.innerText();
        const state = await this.addressInfoElements.state.innerText();
        const zipCode = await this.addressInfoElements.zipCode.innerText();
        const allAddressInfo = {street,aptBldgSuite,city,country,state,zipCode}
        logger.info(`getAddressInfo method executed successfully and returned this data : ${JSON.stringify(allAddressInfo)} `);
        return allAddressInfo
    }

    /**
     * This method returns all contact information of IBC
     * @returns all contact info object
     */
    async getContactInfo(){
        logger.step("getContactInfo method is executing")
        const email = await this.contactInfoElements.email.innerText();
        const confirmEmail = await this.contactInfoElements.confirmEmail.innerText();
        const homePhone = await this.contactInfoElements.homePhone.innerText();
        const mobilePhone = await this.contactInfoElements.mobilePhone.innerText();
        const languagePreference = await this.contactInfoElements.languagePreference.innerText();
        const isHomePhonePrimary = await this.contactInfoElements.isHomePhonePrimary.isChecked();
        const isMobilePhonePrimary = await this.contactInfoElements.isMobilePhonePrimary.isChecked();
        const mkNewscheckbox = await this.contactInfoElements.mkNewscheckbox.isChecked();
        const allContactInfo = {email,confirmEmail,homePhone,mobilePhone,languagePreference,isHomePhonePrimary,isMobilePhonePrimary,mkNewscheckbox};
        logger.info(`getContactInfo method executed successfully and returned this data : ${JSON.stringify(allContactInfo)} `);
        return allContactInfo;

    }


    /**
     * This method return additional information of IBC
     * @returns additional info object
     */
    async getAdditionalInfo(){
        logger.step("getAdditionalInfo method is executing")
        const hasBeenMKIbcYes = this.additionalInformationElements.hasBeenMKIbc.yes.isChecked();
        const hasBeenMKIbcNo = this.additionalInformationElements.hasBeenMKIbc.no.isChecked();
        const marriedToCurrentMKIbcYes = this.additionalInformationElements.marriedToCurrentMKIbc.yes.isChecked();
        const marriedToCurrentMKIbcNo = this.additionalInformationElements.marriedToCurrentMKIbc.no.isChecked();
        const relativeInMkcorpYes = this.additionalInformationElements.relativeInMkcorp.yes.isChecked();
        const relativeInMkcorpNo = this.additionalInformationElements.relativeInMkcorp.no.isChecked();
        const category = this.additionalInformationElements.category.innerText();
        const allAdditionalInfo = {hasBeenMKIbcYes,hasBeenMKIbcNo,marriedToCurrentMKIbcYes,marriedToCurrentMKIbcNo,relativeInMkcorpYes,relativeInMkcorpNo,category}
        logger.info(`getAdditionalInfo method executed successfully and returned this data : ${JSON.stringify(allAdditionalInfo)} `);
        return allAdditionalInfo;
    }

    /**
     * This method returns all legal notices data of IBC
     * @returns all legal notices object
     */
    async getAllLegalNoticesData(){
        logger.step("getAllLegalNoticesData method is executing");
        const consentStatusCheckbox = await this.legalNoticesElements.consentStatusCheckbox.isChecked();
        const repurchasePolicyCheckbox = await this.legalNoticesElements.repurchasePolicyCheckbox.isChecked();
        const termsOfUseCheckbox = await this.legalNoticesElements.termsOfUseCheckbox.isChecked();
        const ssnCheckbox = await this.legalNoticesElements.ssnCheckbox.isChecked();
        const allLegalNoticesData = {consentStatusCheckbox,repurchasePolicyCheckbox,termsOfUseCheckbox,ssnCheckbox};
        logger.info(`getAllLegalNoticesData method executed successfully and returned this data : ${JSON.stringify(allLegalNoticesData)}`);
        return allLegalNoticesData;
    }

}