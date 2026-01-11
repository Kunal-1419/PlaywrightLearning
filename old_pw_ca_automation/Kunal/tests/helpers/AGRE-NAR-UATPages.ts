import { type Locator, type Page } from "@playwright/test";

export class AGRE_NAR_UATPages {

    readonly page: Page;
    readonly url: string;
    readonly recruiterNameInput: Locator;
    readonly phoneOrEmailInput: Locator;
    readonly continueButton: Locator;
    readonly verificationCodeParagraph: Locator;
    readonly verificationCodeInput: Locator;
    readonly toastMessage: Locator;
    readonly newPasswordInput: Locator;
    readonly verifyPasswordInput: Locator;
    readonly submitButton: Locator;
    readonly dateOfBirthInput: Locator;
    readonly saveAndContinueButton: Locator;
    readonly streetLine1Input: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly emailInput: Locator;
    readonly confirmEmaillInput: Locator;
    readonly primayMobileCheckbox: Locator;
    readonly primayPhoneCheckbox: Locator;
    readonly mobileConfirmationInput: Locator;
    readonly IsFormerConsultantInputOptionNo: Locator;
    readonly IsFormerConsultantInputOptionYes: Locator;


    constructor(page: Page){
        this.page = page;
        this.url = 'https://uat.agreements.marykayintouch.com/s/agreements-login?language=en_US&country=us&consultantnumber=2299AP';
        this.recruiterNameInput = page.locator('input.automation-cmtAgreementSignUp-recruiter-name');
        this.phoneOrEmailInput = page.locator('lightning-input.automation-cmtAgreementSignUp-CMT_EnterNumber').getByPlaceholder(/Please enter/);
        this.continueButton = page.getByRole('button', {name: 'Continue'});
        this.verificationCodeParagraph = page.locator('p.automation-cmtIntouchResetPassword-maskedText');
        this.verificationCodeInput = page.locator('//lightning-input[contains(@class,"automation-cmtIntouchResetPassword-verificationCode")]//input');
        this.toastMessage = page.locator('span.toastMessage');
        this.newPasswordInput = page.locator('input[accesskey="newPwd"]');
        this.verifyPasswordInput = page.locator('input[accesskey="verifyPwd"]');
        this.submitButton = page.getByRole('button', {name: 'Submit'});
        this.dateOfBirthInput = page.getByPlaceholder('MM/DD/YYYY');
        this.saveAndContinueButton = page.getByRole('button', {name: 'Save and Continue'});
        this.streetLine1Input = page.locator('input[name="StreetLine1_t__c"]');
        this.cityInput = page.locator('input[name="City_t__c"]');
        this.stateInput = page.locator('input[name="State_p__c"]');
        this.zipCodeInput = page.locator('input[name="PostalCode_t__c"]');
        this.emailInput = page.locator('input[accesskey="Email_em__c"]');
        this.confirmEmaillInput = page.locator('input[accesskey="confirmEmailAddress"]');
        this.primayMobileCheckbox = page.locator('//lightning-input[contains(@class,"automation-cmtAgreementsContactInformation-MobilePhone_ph__c-isPrimary")]//input');
        this.primayPhoneCheckbox = page.locator('//lightning-input[contains(@class,"automation-cmtAgreementsContactInformation-HomePhone_ph__c-isPrimary")]//input');
        this.mobileConfirmationInput = page.locator('//lightning-input[contains(@class,"automation-cmtAgreementsContactInformation-MobilePhone_ph__c")]//input[@type="tel"]');
        // this.IsFormerConsultantInputOptionNo = page.locator('input[name="IsFormerMKConsultant_cb__c"][value="false"]');
        // this.IsFormerConsultantInputOptionYes = page.locator('input[name="IsFormerMKConsultant_cb__c"][value="true"]');
        this.IsFormerConsultantInputOptionNo = page.locator('//input[@name="IsFormerMKConsultant_cb__c" and @value="false"]');
        this.IsFormerConsultantInputOptionYes = page.locator('//input[@name="IsFormerMKConsultant_cb__c" and @value="true"]');
        // this.IsFormerConsultantInputOptionNo = page.getByRole('radio',{name: 'No'}).filter({has: page.locator('//input[@name="IsFormerMKConsultant_cb__c" and @value="true"]')});
        this.IsFormerConsultantInputOptionNo = page.locator("//label[@for='radio-1-14']//span[@class='slds-radio_faux']");
    }

    async goto(page: Page, url: string){
        await page.goto(url);
    }

    async fillName(field: "FirstName" | "MiddleName" | "LastName", value: string){
        await this.page.locator(`input.automation-cmtAgreementsPersonalInformation-${field}_t__c`).fill(value);
    }

    async selectGender(value: string){
        await this.page.locator('button[data-value="Select One"]').click();
        await this.page.getByRole('option', {name: value}).click();
    }
    async selectStateOption(value: string){
        try 
        {
            const stateOption = this.page.getByText(`${value}`, {exact: true});
            await stateOption.waitFor({state: "visible"});
            await stateOption.click();
        }
        catch(error)
        {
            console.log('Invalid Value for State, setting default value to "Puerto Rico"');
            await this.page.getByText(`Puerto Rico`, {exact: true}).waitFor({state: "visible"});
            await this.page.getByText(`Puerto Rico`, {exact: true}).click();
        }
    }
    async selectNoForIsFormerConsultantAndConfirm(){
        
        await this.IsFormerConsultantInputOptionNo.click();
        let check = await this.IsFormerConsultantInputOptionNo.isChecked();
        console.log(`Is option "No" checked for IsFormerConsultact : ${check}`)
        check = !(await this.IsFormerConsultantInputOptionYes.isChecked());
        console.log(`Is option "Yes" checked for IsFormerConsultact : ${check}`)
    }
}