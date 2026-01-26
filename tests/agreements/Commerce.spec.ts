import { test, expect } from "@playwright/test";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage";
import { ContactInformationPage } from "../../pages/agreements/ContactInformationPage";
import { AgreementsCommerceCartPage } from "../../pages/agreements/AgreementsCommerceCartPage"
import { RandomUtils } from "../../utils/random/random.utils";
import { ENV } from "../../utils/env/env";

test('test', async ({ page }) => {


  const agreementsLoginPage = new AgreementsLoginPage(page);
  const passwordUpdatePage = new PasswordUpdatePage(page);
  const agreementPersonalInformationPage = new AgreementsPersonalInformationPage(page);
  const agreementAddressPage = new AgreementAddressPage(page);
  const contactInformationPage = new ContactInformationPage(page);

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

  // Perfrom Manually till select starter kit page

  await test.step('Select started Kit', async () => {
    const commerce = new AgreementsCommerceCartPage(page);
    await commerce.verifyCommerceTitle();
    await commerce.verifyMaryKayEstartHeading();
    await commerce.selectRandomStarterKit();
    await commerce.verifyContinueAndSelect();
    await page.waitForTimeout(50000);
  })
});

