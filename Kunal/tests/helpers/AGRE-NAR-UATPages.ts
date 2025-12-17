import { expect, type Locator, type Page } from "@playwright/test";



export class AGRE_NAR_UATPages {

    readonly page: Page;
    readonly recruiterNameInput: Locator;
    readonly phoneOrEmailInput: Locator;
    readonly continueButton: Locator;
    readonly verificationCodeParagraph: Locator;
    readonly verificationCodeInput: Locator;
    readonly toastMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.recruiterNameInput = page.locator('input.automation-cmtAgreementSignUp-recruiter-name');
        this.phoneOrEmailInput = page.getByPlaceholder(/Please enter/);
        this.continueButton = page.getByRole('button', {name: 'Continue'});
        this.verificationCodeParagraph = page.locator('p.automation-cmtIntouchResetPassword-maskedText');
        this.verificationCodeInput = page.locator('//lightning-input[contains(@class,"automation-cmtIntouchResetPassword-verificationCode")]//input');
        this.toastMessage = page.locator('span.toastMessage');
    }

    async goto(){
        await this.page.goto('https://uat.agreements.marykayintouch.com/s/agreements-login?language=en_US&country=us&consultantnumber=2299AP');
    }
}