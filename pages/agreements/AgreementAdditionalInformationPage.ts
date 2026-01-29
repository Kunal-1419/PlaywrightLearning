import { Page, Locator } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";

export class AdditionalInformationPage extends BasePage {

    //Locators
    readonly isFormerIBCRadioBtnYes: Locator;
    readonly isFormerIBCRadioBtnNo: Locator;
    readonly isMarriedToCurrentIBCYes: Locator;
    readonly isMarriedToCurrentIBCNo: Locator;
    readonly isRelativeMKEmployeeYes: Locator;
    readonly isRelativeMKEmployeeNo: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly formerConsultanrNumber: Locator;
    readonly country: Locator;
    readonly spouseConsultantNumber: Locator;
    readonly category: Locator;
    readonly specificCategory: Locator;
    readonly backBtn: Locator;
    readonly saveAndContinueBtn: Locator;

    constructor(page: Page) {
        super(page);
        logger.debug("Additional Information Page initialised");
        this.isFormerIBCRadioBtnYes = page.locator("//input[(@name='IsFormerMKConsultant_cb__c') and (@value='true')]");
        this.isFormerIBCRadioBtnNo = page.locator("//lightning-radio-group[contains(@class,'IsFormerMKConsultant')]//input[@value='false']/following-sibling::label/span[contains(@class,'radio_faux')]");
        //this.isFormerIBCRadioBtnNo = page.locator("//input[(@name='IsFormerMKConsultant_cb__c') and (@value='false')]");
        this.isMarriedToCurrentIBCYes = page.locator("//input[(@name='HasSpouseMKConsultant_cb__c') and (@value='true')]");
        this.isMarriedToCurrentIBCNo = page.locator("//lightning-radio-group[contains(@class,'HasSpouseMKConsultant_cb__c ')]//input[@value='false']/following-sibling::label/span[contains(@class,'radio_faux')]");
        //this.isMarriedToCurrentIBCNo = page.locator("//input[(@name='HasSpouseMKConsultant_cb__c') and (@value='false')]");
        this.isRelativeMKEmployeeYes = page.locator("//input[(@name='HasRelativesWorkingAtMK_cb__c') and (@value='true')]");
        this.isRelativeMKEmployeeNo = page.locator("//lightning-radio-group[contains(@class,'HasRelativesWorkingAtMK_cb__c ')]//input[@value='false']/following-sibling::label/span[contains(@class,'radio_faux')]");
        //this.isRelativeMKEmployeeNo = page.locator("//input[(@name='HasRelativesWorkingAtMK_cb__c') and (@value='false')]");
        this.firstName = page.locator("//input[contains(@class, 'automation-cmtAgreementsAdditionalInformation-FormerFirstName_t__c')]");
        this.lastName = page.locator("//input[contains(@class, 'automation-cmtAgreementsAdditionalInformation-FormerLastName_t__c')]");
        this.formerConsultanrNumber = page.locator("//input[contains(@class, 'automation-cmtAgreementsAdditionalInformation-ConsultantNumber_t__c')]");
        this.country = page.locator("//lightning-combobox[contains(@class, 'automation-cmtAgreementsAdditionalInformation-SubsidiaryName__c')]");
        this.spouseConsultantNumber = page.locator("//input[contains(@class, 'automation-cmtAgreementsAdditionalInformation-SpouseConsultantNumber_t__c')]");
        this.category = page.locator("//lightning-combobox[contains(@class, 'automation-cmtAgreementsAdditionalInformation-Ethnicity_mp__c')]");
        this.specificCategory = page.getByTitle("Black or African American");
        this.backBtn = page.locator("button.automation-cmtAgreementsAdditionalInformation-CMT_Back");
        this.saveAndContinueBtn = page.locator("button.automation-cmtAgreementsAdditionalInformation-CMT_Save_and_Continue");

        logger.info("Additinal Information Object Initialised");
    }

    //Select No Radio Button for Former IBC Que
    async selectFormerIBCRadioBtnNo(): Promise<void> {
        logger.step("Selected Former IBC to No");
        await this.isFormerIBCRadioBtnNo.click();
    }

    //Return true if Former IBC Radio Button is Selected
    async isFormerIBCRadioBtnNoSelected(): Promise<Boolean> {
        return this.isFormerIBCRadioBtnNo.isChecked();
    }

    //Select No Radio Button for Married To Current MK IBC
    async selectMarriedToCurrentMKIBCRadioBtnNo(): Promise<void> {
        logger.step("Selected Married To Current MK IBC to No");
        await this.isMarriedToCurrentIBCNo.click();
    }

    //Return true if Married to Current MK IBC Radio Button is selected
    async isMarriedToCurrentMKIBCNoSelected(): Promise<Boolean> {
        return this.isMarriedToCurrentIBCNo.isChecked();
    }

    //Select No Radio Btn for Relative MK Employee
    async selectedRelativeMKEmployeeRadioBtnNo(): Promise<void> {
        logger.step("Selected Relative MK Employee to No");
        await this.isRelativeMKEmployeeNo.click();
    }

    //Retuen true if Relative MK Employee Radio Btn is selected
    async isRelativeMKEmployeeNoSelected(): Promise<Boolean> {
        return this.isRelativeMKEmployeeNo.isChecked();
    }

    //Click on Category Menu for Dropdown
    async clickCategoryMenuForDropdown(): Promise<void> {
        logger.step("Click on Category Menu for Dropdown");
        await this.category.click();
    }

    //Return true if Dropdown is visible
    async isCategoryMenuForDropdownVisible(): Promise<Boolean> {
        return this.specificCategory.isVisible();
    }

    //Click any one category
    async clickOnSelectCategoryFromDropdown(): Promise<void> {
        logger.step("Selecct Only one Category")
        await this.specificCategory.click();
    }

    //Select Submit Btn
    async clickSubmitBtn(): Promise<void> {
        logger.step("Click Submit BUtton");
        await this.saveAndContinueBtn.click();
    }

    //Retuen true if Save Btn is visible
    async isSaveBtnVisible(): Promise<Boolean> {
        return this.saveAndContinueBtn.isVisible();
    }

    async waitForPageReady(): Promise<void> {
        logger.info("Waiting for Agreement Additional Information page to be ready");
        await Promise.all([
            this.isFormerIBCRadioBtnYes.waitFor({state: "visible"}),
            this.isMarriedToCurrentIBCNo.waitFor({state: "visible"}),
            this.isRelativeMKEmployeeNo.waitFor({state: "visible"}),
            this.category.waitFor({state: "visible"}),
            this.saveAndContinueBtn.waitFor({state: "visible"})
        ]);
    }

}