import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import {test,expect} from "@playwright/test"
import { ENV } from "../../utils/env/env";
import { RandomUtils } from "../../utils/random/random.utils";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { AdditionalInformationPage } from "../../pages/agreements/AgreementAdditionalInformationPage";
import { AgreementsTermsPage } from "../../pages/agreements/AgreementLegalNoticePage";
import { AgreementReviewPage } from "../../pages/agreements/AgreementReviewPage";

test("Agreement flow till Review Page",async({page})=>{
    const agreementsLoginPage = new AgreementsLoginPage(page);
    const passwordUpdatePage = new PasswordUpdatePage(page);
    const agreementPersonalInformationPage = new AgreementsPersonalInformationPage(page);
    const agreementAddressPage = new AgreementAddressPage(page);
    const agreementContactInfopage = new ContactInformationPage(page);
    const agreementadditionalInfoPage = new AdditionalInformationPage(page);
    const agreementLegalNoticePage = new AgreementsTermsPage(page);
    const agreementReviewPage = new AgreementReviewPage(page);

    await test.step("Go to Agreement URL",async ()=>{
        await agreementsLoginPage.goto(ENV.agreementsLoginUrl);
        await agreementsLoginPage.waitForPageReady();
    })

    await test.step("Click on Mobile number field and enter value",async()=>{
        await agreementsLoginPage.selectSignUpByPhone();
        const mobileNumber = RandomUtils.getRandomMobile();
        await agreementsLoginPage.isMobileNumberInputVisible();
        await agreementsLoginPage.enterMobileNumber(mobileNumber);

    })

    await test.step("Check Notification policy and click on continue button",async()=>{
        await agreementsLoginPage.acceptPolicy();
        await agreementsLoginPage.isPolicyAccepted();
        await agreementsLoginPage.isContinueEnabled();
        await agreementsLoginPage.clickContinue();
        await agreementsLoginPage.verifyToastMessage("Your signup process is starting");
    })

    await test.step("Verify Password upadate page is visible",async()=>{
        await passwordUpdatePage.waitForPageReady();
        await passwordUpdatePage.verifyOnPasswordUpdatePage();
    })

    await test.step("Complete process of password updation on Password Update page",async()=>{
        await passwordUpdatePage.completePasswordSetupUsingUICode("MKuat2015!");
    })

    await test.step("Fill personal details on Personal Information page", async()=>{
        await agreementPersonalInformationPage.waitForPageReady();
        await agreementPersonalInformationPage.fillCompletePersonalInformation();
        await agreementPersonalInformationPage.savePersonalInfoAndContinue();
    })

    await test.step("Fill Address information",async()=>{
        await agreementAddressPage.waitForPageReady();
        await agreementAddressPage.fillCompleteAddressDetails();
        await agreementAddressPage.saveAddressAndContinue();

    })

    await test.step("Fill Contact Information",async()=>{
        await agreementContactInfopage.waitForPageReady();
        const randomEmail = RandomUtils.getRandomEmail();
        await agreementContactInfopage.enterEmailAndConfirmEmail(randomEmail);
        await agreementContactInfopage.isSaveAndContinueEnabled();
        await agreementContactInfopage.clickSaveAndContinue();
    })

    await test.step("Fill all additional informations",async()=>{
        await agreementadditionalInfoPage.waitForPageReady();
        await agreementadditionalInfoPage.selectFormerIBCRadioBtnNo();
        await agreementadditionalInfoPage.isFormerIBCRadioBtnNoSelected();

        await agreementadditionalInfoPage.selectMarriedToCurrentMKIBCRadioBtnNo();
        await agreementadditionalInfoPage.isMarriedToCurrentMKIBCNoSelected();

        await agreementadditionalInfoPage.selectedRelativeMKEmployeeRadioBtnNo();
        await agreementadditionalInfoPage.isRelativeMKEmployeeNoSelected();

        await agreementadditionalInfoPage.clickCategoryMenuForDropdown();
        const dropdownVisible : Boolean = await agreementadditionalInfoPage.isCategoryMenuForDropdownVisible();
        expect(dropdownVisible).toBeTruthy();
        await agreementadditionalInfoPage.clickOnSelectCategoryFromDropdown();

        await agreementadditionalInfoPage.isSaveBtnVisible();
        await agreementadditionalInfoPage.clickSubmitBtn();
    })

    await test.step("Fill details on Legal Notices",async()=>{
        await agreementLegalNoticePage. waitForPageReady();
        await agreementLegalNoticePage.acceptAllAgreements();
        await agreementLegalNoticePage.clickSaveAndContinue();
    })

    await test.step("Review all details on review page",async()=>{
        await agreementReviewPage.waitForPageReady();
        await agreementReviewPage.clickOnConfirmationCheckbox();
        await agreementReviewPage.isSelectStartUpButtonEnabled();
    })
    
})
