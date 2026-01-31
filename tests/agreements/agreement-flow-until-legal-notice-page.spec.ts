import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { AdditionalInformationPage } from "../../pages/agreements/AgreementAdditionalInformationPage";
import { AgreementsTermsPage } from "../../pages/agreements/AgreementLegalNoticePage";

import { ENV } from "../../utils/env/env";
import { RandomUtils } from "../../utils/random/random.utils";

import {test,expect} from "@playwright/test";

test.describe( "E2E Agreement Test flow upto Legal Notice Page", () =>{

    test("test for Login Page", async({page})=>{

        const loginPage = new AgreementsLoginPage(page);
        const otpPage = new PasswordUpdatePage(page);
        const personalInfo = new AgreementsPersonalInformationPage(page);
        const address = new AgreementAddressPage(page);
        const contactInfo = new ContactInformationPage(page);
        const additionalInfo = new AdditionalInformationPage(page);
        const termsOfUse = new AgreementsTermsPage(page);

        await loginPage.goto(`${ENV.agreementsLoginUrl}`);
  
        await loginPage.waitForPageReady();

        await test.step("Step 1 - Login using phone", async() => {
            await loginPage.selectSignUpMethod("phone");

            await loginPage.enterMobileNumber(
                await RandomUtils.getRandomMobile(),
            );

            await loginPage.acceptPolicyAndContinue();
            
            const toastVerification = await loginPage.verifyToastMessage( "Your signup process is starting.", );
            expect(toastVerification).toBeTruthy();

            await otpPage.waitForPageReady();
        })

        await test.step("Step 2 – Enter Otp & Update password ", async () => {
            
            await otpPage.waitForPageReady();

            await otpPage.verifyOnPasswordUpdatePage();
            await otpPage.completePasswordSetupUsingUICode("MKuat2015!");

             const toastVerification = await otpPage.verifyToastMessage("Your Mary Kay password has been successfully saved.");
             expect(toastVerification).toBeTruthy();
        })

        await test.step("step 3 Enter the personal Information", async () =>{

            await personalInfo.waitForPageReady();
            await personalInfo.fillCompletePersonalInformation();
            await personalInfo.savePersonalInfoAndContinue();
           
        })

        await test.step("step 4 Enter Valid Address", async () =>{
            await address.waitForPageReady();
            await address.fillCompleteAddressDetails();
            await address.saveAddressAndContinue();
        })

        await test.step("Step – Enter Contact Info", async () => {

            await contactInfo.waitForPageReady();
            const email = RandomUtils.getRandomEmail();
            await contactInfo.enterEmailAndConfirmEmail(email);

            const isEmailMatch = await contactInfo.areEmailFieldsMatching();
            expect(isEmailMatch).toBeTruthy();

            await contactInfo.acceptPolicy();

            const isSaveEnabled = await contactInfo.isSaveAndContinueEnabled();
            expect(isSaveEnabled).toBeTruthy();

            await contactInfo.clickSaveAndContinue();
        });

         await test.step("Step 6: Fill Additional Info", async () => {

            await additionalInfo.waitForPageReady();

            await additionalInfo.selectFormerIBCRadioBtnNo();
            await expect(await additionalInfo.isFormerIBCRadioBtnNoSelected()).toBeTruthy();

            await additionalInfo.selectMarriedToCurrentMKIBCRadioBtnNo();
            await expect(await additionalInfo.isMarriedToCurrentMKIBCNoSelected()).toBeTruthy();

            await additionalInfo.selectedRelativeMKEmployeeRadioBtnNo();
            await expect(await additionalInfo.isRelativeMKEmployeeNoSelected()).toBeTruthy();

            await additionalInfo.clickCategoryMenuForDropdown();
            await expect(await additionalInfo.isCategoryMenuForDropdownVisible()).toBeTruthy();

            await additionalInfo.clickOnSelectCategoryFromDropdown();

            await expect(await additionalInfo.isSaveBtnVisible()).toBeTruthy();
            await additionalInfo.clickSubmitBtn();

        });

         await test.step("Step 7: Accept terms & conditions agreements", async () => {

            
            await termsOfUse.waitForPageReady();
            // var ankit = await termsOfUse.isAcceptTermsConditionsCheckboxEnabled();
            // await expect(termsOfUse.isAcceptTermsConditionsCheckboxEnabled()).toBeFalsy();

            await termsOfUse.scrollAgreementToBottom();
            // await expect(termsOfUse.isAcceptTermsConditionsCheckboxEnabled()).toBeTruthy();
            // await expect(termsOfUse.acceptPrivacyPolicy).toBeVisible();
            // await expect(termsOfUse.acceptTermsOfUse).toBeVisible();
            // await expect(termsOfUse.acceptReadTerms).toBeVisible();

            await termsOfUse.acceptAllAgreements();

            await expect(termsOfUse.saveAndContinueButton).toBeEnabled();
            await termsOfUse.clickSaveAndContinue();
        });

    })
})
