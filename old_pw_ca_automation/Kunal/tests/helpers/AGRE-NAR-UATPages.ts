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

    constructor(page: Page){
        this.page = page;
        this.url = 'https://uat.agreements.marykayintouch.com/s/agreements-login?language=en_US&country=us&consultantnumber=2299AP';
        this.recruiterNameInput = page.locator('input.automation-cmtAgreementSignUp-recruiter-name');
        this.phoneOrEmailInput = page.locator('lightning-input.automation-cmtAgreementSignUp-CMT_EnterNumber').getByPlaceholder(/Please enter/);
        this.continueButton = page.getByRole('button', {name: 'Continue'});
        this.verificationCodeParagraph = page.locator('p.automation-cmtIntouchResetPassword-maskedText');
        this.verificationCodeInput = page.locator('//lightning-input[contains(@class,"automation-cmtIntouchResetPassword-verificationCode")]//input');
        this.toastMessage = page.locator('span.toastMessage');
        this.newPasswordInput = page.locator('//input[@accesskey="newPwd"]');
        this.verifyPasswordInput = page.locator('//input[@accesskey="verifyPwd"]');
        this.submitButton = page.getByRole('button', {name: 'Submit'});
        this.dateOfBirthInput = page.getByPlaceholder('MM/DD/YYYY');
        this.saveAndContinueButton = page.getByRole('button', {name: 'Save and Continue'});
    }

    async goto(page: Page, url: string){
        await page.goto(url);
    }

    async fillName(field: "FirstName" | "MiddleName" | "LastName", value: string){
        await this.page.locator(`input.automation-cmtAgreementsPersonalInformation-${field}_t__c`).fill(value);
    }

    async selectGender(value: string){
        await this.page.locator('//button[@data-value="Select One"]').click();
        await this.page.getByRole('option', {name: value}).click();
    }
}