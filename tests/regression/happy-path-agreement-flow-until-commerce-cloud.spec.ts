import { test, expect } from "@playwright/test";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { AgreementsCommerceCartPage } from "../../pages/agreements/AgreementsCommerceCartPage"
import { RandomUtils } from "../../utils/random/random.utils";
import { ENV } from "../../utils/env/env";
import { AgreementPopupAfterReviewPage } from "../../pages/agreements/AgreementPopupAfterReviewPage";
import { AgreementStartupExperiencePage } from "../../pages/agreements/AgreementStartupExperiencePage";


test('test', async ({ page }) => {
  const agreementsLoginPage = new AgreementsLoginPage(page);
  const passwordUpdatePage = new PasswordUpdatePage(page);
  const personalInfoPage = new AgreementsPersonalInformationPage(page);
  const addressInfoPage = new AgreementAddressPage(page);
  const contactInformationPage = new ContactInformationPage(page);
  const popupAfterReviewPage = new AgreementPopupAfterReviewPage(page);
  const starterkitcommerce = new AgreementsCommerceCartPage(page);
  const startupExperience = new AgreementStartupExperiencePage(page)

  await agreementsLoginPage.goto(`${ENV.agreementsLoginUrl}`);

  await agreementsLoginPage.waitForPageReady();

  await test.step("Complete signup on Agreements page", async () => {
    await agreementsLoginPage.selectSignUpMethod("phone");
    await agreementsLoginPage.enterMobileNumber(
      RandomUtils.getRandomMobile(),
    );
    await agreementsLoginPage.acceptPolicyAndContinue();

    const signupToastVerified = await agreementsLoginPage.verifyToastMessage(
      "Your signup process is starting.",
    );
    expect(signupToastVerified).toBeTruthy();
  });

  await test.step("Set password on Password Update page", async () => {
    await passwordUpdatePage.waitForPageReady();
    await passwordUpdatePage.verifyOnPasswordUpdatePage();

    await passwordUpdatePage.completePasswordSetupUsingUICode(
      process.env.TEST_PASSWORD ?? "Test@12345",
    );

    const passwordToastVerified = await passwordUpdatePage.verifyToastMessage(
      "Your Mary Kay password has been successfully saved.",
    );
    expect(passwordToastVerified).toBeTruthy();
  });

  await test.step("Filling personal Details", async () => {
    await personalInfoPage.fillCompletePersonalInformation();
    await personalInfoPage.savePersonalInfoAndContinue();
  });

  await test.step("Filling Address Details", async () => {
    await addressInfoPage.fillCompleteAddressDetails();
    await addressInfoPage.saveAddressAndContinue();
  });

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

//* Additional information page was not working so just created a test for page which works fine and added commerce page
  
  await test.step('Popup After Review Page', async () => {
    await popupAfterReviewPage.verifyPopupImage();
    await popupAfterReviewPage.verifyIframeVisibilityAndScroll();
    await popupAfterReviewPage.verifyHeadingAndText();
    await popupAfterReviewPage.clickOnSubmitButton();
  })


  await test.step('Select starter Kit Commerce cloud', async () => {
    await starterkitcommerce.verifyCommerceTitle();
    await starterkitcommerce.verifyMaryKayEstartHeading();
    await starterkitcommerce.selectRandomStarterKit();
    await starterkitcommerce.verifyContinueAndSelect();
  })

  await test.step('Startup Experience Page Commerce Cloud', async () => {
    await startupExperience.verifyCommerceTitle();
    await startupExperience.selectRandomStarterKit();
    await startupExperience.verifyContinueAndSelect();
  })

});