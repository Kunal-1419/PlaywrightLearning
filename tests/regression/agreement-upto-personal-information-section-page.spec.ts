import {test, expect} from "../../utils/fixture/networkCheckup";

import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { ENV } from "../../utils/env/env";
import { RandomUtils } from "../../utils/random/random.utils";
import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage";
import {AgreementAddressPage} from "../../pages/agreements/AgreementAddressPage";

test('Agreement upto personal information page', async ({page}) => {
    const agreementsLoginPage = new AgreementsLoginPage(page);
    const passwordUpdatePage = new PasswordUpdatePage(page);
    const personalInfoPage = new AgreementsPersonalInformationPage(page);
    const addresspage = new AgreementAddressPage(page);

    await agreementsLoginPage.goto(`${ENV.agreementsLoginUrl}`);

    await agreementsLoginPage.waitForPageReady();

    await test.step("Complete agreement sign up on agreement signup page", async () => {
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

    await test.step("Set password on create password page", async () => {
      await passwordUpdatePage.waitForPageReady();
      await passwordUpdatePage.verifyOnPasswordUpdatePage();

      await passwordUpdatePage.completePasswordSetupUsingUICode(
        process.env.TEST_PASSWORD || "MKuat!12345",
      );

      const passwordToastVerified = await passwordUpdatePage.verifyToastMessage(
        "Your Mary Kay password has been successfully saved.",
      );
      expect(passwordToastVerified).toBeTruthy();
    });

    await test.step("Fill personal information", async () => {
        await personalInfoPage.fillCompletePersonalInformation();
        await personalInfoPage.savePersonalInfoAndContinue();
    });
    await test.step("Verify addrees section page is visible", async()=>{
      await addresspage.waitForPageReady();
    })

  });