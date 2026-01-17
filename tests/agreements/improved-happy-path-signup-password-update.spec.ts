import { test, expect } from "@playwright/test";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { RandomUtils } from "../../utils/random/random.utils";
import { ENV } from "../../utils/env/env";

test.describe("Happy Path - Email Signup and Password Setup", () => {
  test("User completes signup using phone and sets password successfully", async ({
    page,
  }) => {
    const agreementsLoginPage = new AgreementsLoginPage(page);
    const passwordUpdatePage = new PasswordUpdatePage(page);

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
  });
});
