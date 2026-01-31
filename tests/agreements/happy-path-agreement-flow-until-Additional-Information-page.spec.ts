import { test, expect } from "@playwright/test";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { AdditionalInformationPage } from "../../pages/agreements/AgreementAdditionalInformationPage";
import { RandomUtils } from "../../utils/random/random.utils";
import { ENV } from "../../utils/env/env";

test.describe("Agreement Flow - Until Additional Info", () => {
    test("User completes signup and reaches Contact Information page", async ({ page }) => {
        const agreementsLoginPage = new AgreementsLoginPage(page);
        const passwordUpdatePage = new PasswordUpdatePage(page);
        const agreementPersonalInformationPage = new AgreementsPersonalInformationPage(page);
        const agreementAddressPage = new AgreementAddressPage(page);
        const contactInformationPage = new ContactInformationPage(page);
        const agreementAdditionalInformation = new AdditionalInformationPage(page);

        await agreementsLoginPage.goto(`${ENV.agreementsLoginUrl}`);

        await test.step("Complete signup on Agreements page", async () => {
            await agreementsLoginPage.waitForPageReady();
            await agreementsLoginPage.selectSignUpMethod("phone");
            // Enter Random Mobile Number 
            await agreementsLoginPage.enterMobileNumber(RandomUtils.getRandomMobile());
            // Accept Policy And Continue to Next Page 
            await agreementsLoginPage.acceptPolicyAndContinue();
            const signupToastVerified = await agreementsLoginPage.verifyToastMessage("Your signup process is starting.");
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

        await test.step("Enter IBC Additional Info.", async() => {
            await agreementAdditionalInformation.waitForPageReady();    
            //Select No Radio Button for Former IBC Que
            await agreementAdditionalInformation.selectFormerIBCRadioBtnNo();
            //Verify true if Former IBC Radio Button is Selected
            expect(await agreementAdditionalInformation.isFormerIBCRadioBtnNoSelected()).toBeTruthy();
            //Select No Radio Button for Married To Current MK IBC
            await agreementAdditionalInformation.selectMarriedToCurrentMKIBCRadioBtnNo();
            //Verify true if Married to Current MK IBC Radio Button is selected
            expect(await agreementAdditionalInformation.isMarriedToCurrentMKIBCNoSelected()).toBeTruthy();
            //Select No Radio Btn for Relative MK Employee
            await agreementAdditionalInformation.selectedRelativeMKEmployeeRadioBtnNo();
            //Verify true if Relative MK Employee Radio Btn is selected
            expect(await agreementAdditionalInformation.isRelativeMKEmployeeNoSelected()).toBeTruthy();
            //Click on Category Menu for Dropdown
            await agreementAdditionalInformation.clickCategoryMenuForDropdown();
            //Verify true if Dropdown is visible
            expect(await agreementAdditionalInformation.isCategoryMenuForDropdownVisible()).toBeTruthy();
            //Click any one category
            await agreementAdditionalInformation.clickOnSelectCategoryFromDropdown();
            //Select Submit Btn
            await agreementAdditionalInformation.clickSubmitBtn();
            //Verify true if Save Btn is visible
            expect(await agreementAdditionalInformation.isSaveBtnVisible()).toBeTruthy();
        })

    })
})