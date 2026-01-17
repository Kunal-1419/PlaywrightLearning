import { test, expect } from "@playwright/test";
import { AgreementsLoginPage } from "../../pages/agreements/AgreementsLoginPage";
import { PasswordUpdatePage } from "../../pages/agreements/PasswordUpdatePage";
import { RandomUtils } from "../../utils/random/random.utils";


test.describe("Happy Path - Email Signup and Password Setup", () => {
  test("User completes signup using email and sets password successfully", async ({ page }) => {
    // =====================
    // Arrange
    // =====================
    const agreementsLoginPage = new AgreementsLoginPage(page);
    const passwordUpdatePage = new PasswordUpdatePage(page);

    // =====================
    // Step 1: Agreements Login Page
    // =====================
    await agreementsLoginPage.goto(
      "https://mknar--nar1uat.sandbox.my.site.com/us/s/agreements-login?language=en_US&country=us&consultantnumber=M74720",
    );

    await agreementsLoginPage.waitForPageReady();

    // Select Email sign-up
    await agreementsLoginPage.selectSignUpMethod("phone");
    expect(await agreementsLoginPage.isMobileNumberInputVisible()).toBeTruthy();

    // Enter email
    await agreementsLoginPage.enterMobileNumber(RandomUtils.getRandomMobile());

    // Accept policy
    await agreementsLoginPage.acceptPolicy();
    expect(await agreementsLoginPage.isPolicyAccepted()).toBeTruthy();

    // Continue
    await agreementsLoginPage.clickContinue();

    // Verify success toast
    await agreementsLoginPage.verifyToastMessage(
      "Your signup process is starting.  You are being redirected to the password setup page.",
    );

    // =====================
    // Step 2: Password Update Page
    // =====================
    await passwordUpdatePage.waitForPageReady();
    await passwordUpdatePage.verifyOnPasswordUpdatePage();

    // Complete password setup using UI code
    await passwordUpdatePage.completePasswordSetupUsingUICode(
      "Test@12345",
    );

    // Verify success toast
    await passwordUpdatePage.verifyToastMessage(
      "Your Mary Kay password has been successfully saved.",
    );
  });
});
