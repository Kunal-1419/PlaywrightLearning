import { test, expect } from "@playwright/test";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { RandomUtils } from "../../utils/random/random.utils";
import { ENV } from "../../utils/env/env";

test.describe("Agreement Flow - Until Contact Info", () => {
    test("User completes signup and reaches Contact Information page", async ({ page }) => {
        const agreementsLoginPage = new AgreementsLoginPage(page);
        const passwordUpdatePage = new PasswordUpdatePage(page);
        const agreementPersonalInformationPage = new AgreementsPersonalInformationPage(page);
        const agreementAddressPage = new AgreementAddressPage(page);
        const contactInformationPage = new ContactInformationPage(page);

        await agreementsLoginPage.goto(`${ENV.agreementsLoginUrl}`);
        await agreementsLoginPage.waitForPageReady();

        await test.step("Complete signup on Agreements page", async () => {
            await agreementsLoginPage.selectSignUpMethod("phone");
            // Enter Random Mobile Number 
            await agreementsLoginPage.enterMobileNumber(
                RandomUtils.getRandomMobile(),
            );
            // Accept Policy And Continue to Next Page 
            await agreementsLoginPage.acceptPolicyAndContinue();
            const signupToastVerified = await agreementsLoginPage.verifyToastMessage(
                "Your signup process is starting.",
            );
            expect(signupToastVerified).toBeTruthy();
        });

        await test.step("Set password on Password Update page", async () => {
            await passwordUpdatePage.waitForPageReady();
            // Verify Password Update Page is Opened 
            await passwordUpdatePage.verifyOnPasswordUpdatePage();
            // Complete Password Setup 
            await passwordUpdatePage.completePasswordSetupUsingUICode(process.env.TEST_PASSWORD ?? "Test@12345",);
            const passwordToastVerified = await passwordUpdatePage.verifyToastMessage("Your Mary Kay password has been successfully saved.",);
            expect(passwordToastVerified).toBeTruthy();
        });

        await test.step("Enter IBC Personal Information", async () => {
            await agreementPersonalInformationPage.waitForPageReady();
            // Enter IBC Personal Information 
            await agreementPersonalInformationPage.fillCompletePersonalInformation();
            // Click Save And Continue Button
            await agreementPersonalInformationPage.savePersonalInfoAndContinue();
        })

        await test.step("Enter IBC Address Information", async () => {
            await agreementAddressPage.waitForPageReady();
            // Enter Complete Address Details 
            await agreementAddressPage.fillCompleteAddressDetails();
            // Click Save and Continue Button
            await expect(agreementAddressPage.saveAndContinueButton).toBeVisible();
            await expect(agreementAddressPage.saveAndContinueButton).toBeEnabled();
            await agreementAddressPage.saveAddressAndContinue();
        })

        await test.step("Enter IBC Contact Information", async () => {
            await contactInformationPage.waitForPageReady();
            // Enter Email
            const email = RandomUtils.getRandomEmail("yopmail.com");
            await contactInformationPage.clearEmail();
            await contactInformationPage.enterEmail(email);
            // Enter Confirm Email 
            await contactInformationPage.clearConfirmEmail();
            await contactInformationPage.enterConfirmEmail(email);
            // Verify Email And Confirm Email 
            expect(await contactInformationPage.areEmailFieldsMatching()).toBeTruthy();
            // Verify Language Preference Dropdown is Visible And Open Language Preference Dropdown
            expect(await contactInformationPage.isLanguageDropdownVisible()).toBeTruthy();
            expect(await contactInformationPage.isLanguageDropdownEnabled()).toBeTruthy();
            await contactInformationPage.openLanguageDropdown();
            expect(await contactInformationPage.isLanguageDropdownOpen()).toBeTruthy();
            // Select And Verify Language  
            await contactInformationPage.selectLanguage("Español");
            expect(await contactInformationPage.isLanguageSelected("Español")).toBeTruthy();
            // Verify Mobile Phone Field is Disabled
            expect(await contactInformationPage.isMobilePhoneDisabled()).toBeTruthy();
            // Verify Home Phone Field And Enter Home Phone
            expect(await contactInformationPage.isHomePhoneVisible()).toBeTruthy();
            expect(await contactInformationPage.isHomePhoneEnabled()).toBeTruthy();
            await contactInformationPage.enterHomePhone(RandomUtils.getRandomMobile());
            // Select Home Phone As Primary Phone Number And Verify UI 
            await contactInformationPage.selectHomePhoneAsPrimaryAndVerifyUI();
            // Accept policy
            await contactInformationPage.acceptPolicy();
            expect(await contactInformationPage.isPolicyAccepted()).toBeTruthy();
            // Click Save And Continue Button 
            expect(await contactInformationPage.isSaveAndContinueEnabled()).toBeTruthy();
            await contactInformationPage.clickSaveAndContinue();
        })
    })
})