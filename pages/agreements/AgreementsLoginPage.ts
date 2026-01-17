import { Page, Locator } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";

export class AgreementsLoginPage extends BasePage {
  // ===== Locators =====
  readonly signUpByEmailRadio: Locator;
  readonly signUpByPhoneRadio: Locator;

  readonly emailAddressInput: Locator;
  readonly mobileNumberInput: Locator;

  readonly acceptPolicyCheckbox: Locator;
  readonly policySection: Locator;

  readonly continueButton: Locator;

  readonly toastMessage: Locator;

  constructor(page: Page) {
    super(page)
    logger.debug("AgreementsLoginPage initialized");
    // Signup method radios
    this.signUpByEmailRadio = page.locator(
      "//div[contains(@class, 'automation-cmtAgreementSignUp-byEmail')]"
    );
    this.signUpByPhoneRadio = page.locator(
      "//div[contains(@class, 'automation-cmtAgreementSignUp-byPhone')]"
    );
    // Conditional inputs
    this.emailAddressInput = page.locator("//input[contains(@class, 'automation-cmtAgreementSignUp-Email_em__c')]");
    this.mobileNumberInput = page.locator("//lightning-input[contains(@class, 'automation-cmtAgreementSignUp-CMT_EnterNumber slds-form-element')]//input");
    // Policy acceptance
    this.policySection = page.locator("");
    this.acceptPolicyCheckbox = this.policySection.locator(
      "//lightning-input[contains(@class,'automation-cmtAgreementSignUp-CommunicationOptIn_cb__c')]//lightning-primitive-input-checkbox"
    );

    // Continue CTA
    this.continueButton = page.locator('.automation-cmtAgreementSignUp-CMT_SignUp');

    //tost
    this.toastMessage = page.locator(
      '.toastMessage'
    );
  }

  // ===== Actions/BEHAVIOR=====
  /**
   * Select Email as sign-up method
   */
  async selectSignUpByEmail(): Promise<void> {
    logger.step("Selecting sign-up method: Email");
    await this.signUpByEmailRadio.check();
    await this.emailAddressInput.waitFor({ state: "visible" });
  }

  /**
   * Select Phone as sign-up method
   */
  async selectSignUpByPhone(): Promise<void> {
    logger.step("Selecting sign-up method: Phone");
    await this.signUpByPhoneRadio.check();
    await this.mobileNumberInput.waitFor({ state: "visible" });
  }
  /**
   * Returns true if Email option is selected
   */
  async isSignUpByEmailSelected(): Promise<boolean> {
    return await this.signUpByEmailRadio.isChecked();
  }
  /**
   * Returns true if Phone option is selected
   */
  async isSignUpByPhoneSelected(): Promise<boolean> {
    return await this.signUpByPhoneRadio.isChecked();
  }
  /**
   * Get currently selected sign-up method
   */
  async getSelectedSignUpMethod(): Promise<"email" | "phone" | null> {
    logger.debug("Fetching selected sign-up method");

    if (await this.signUpByEmailRadio.isChecked()) return "email";
    if (await this.signUpByPhoneRadio.isChecked()) return "phone";
    return null;
  }
  /**
   * Generic selector for sign-up method
   */
  async selectSignUpMethod(method: "email" | "phone"): Promise<void> {
    logger.info(`Selecting sign-up method dynamically: ${method}`);
    method === "email"
      ? await this.selectSignUpByEmail()
      : await this.selectSignUpByPhone();
  }

  /**
   * Enter email address
   */
  async enterEmail(email: string): Promise<void> {
    logger.step(`Entering email address: ${email}`);
    await this.emailAddressInput.fill(email);
  }

  /**
   * Clears the email input field.
   */
  async clearEmail(): Promise<void> {
    logger.debug("Clearing email input");
    await this.emailAddressInput.clear();
  }

  /**
   * Returns true if the email input field is visible.
   */
  async isEmailInputVisible(): Promise<boolean> {
    return await this.emailAddressInput.isVisible();
  }
  /**
   * Enter mobile number
   */
  async enterMobileNumber(number: string): Promise<void> {
    logger.step(`Entering mobile number: ${number}`);
    await this.mobileNumberInput.fill(number);
  }

  /**
   * Clears the mobile number input field.
   */
  async clearMobileNumber(): Promise<void> {
    logger.debug("Clearing mobile number input");
    await this.mobileNumberInput.clear();
  }

  /**
   * Returns true if the mobile number input field is visible.
   */
  async isMobileNumberInputVisible(): Promise<boolean> {
    return await this.mobileNumberInput.isVisible();
  }

  /**
   * Selects Email sign-up option and waits for email input to appear.
   */
  async selectEmailAndVerifyUI(): Promise<void> {
    await this.selectSignUpByEmail();
    await this.emailAddressInput.waitFor({ state: "visible" });
  }

  /**
   * Selects Phone sign-up option and waits for mobile input to appear.
   */
  async selectPhoneAndVerifyUI(): Promise<void> {
    await this.selectSignUpByPhone();
    await this.mobileNumberInput.waitFor({ state: "visible" });
  }

  /**
   * Accept expiration and notifications policy
   */
  async acceptPolicy(): Promise<void> {
    logger.step("Accepting expiration and notification policy");
    await this.acceptPolicyCheckbox.check();
  }

  /**
   * Unchecks the expiration and notification policy checkbox.
   */
  async unacceptPolicy(): Promise<void> {
    logger.warn("Unchecking expiration and notification policy");
    await this.acceptPolicyCheckbox.uncheck();
  }

  /**
   * Returns true if the expiration and notification policy is accepted.
   */
  async isPolicyAccepted(): Promise<boolean> {
    return await this.acceptPolicyCheckbox.isChecked();
  }

  /**
   * Click Continue button
   */
  async clickContinue(): Promise<void> {
    logger.step("Clicking Continue button");
    await this.continueButton.click();
  }

  /**
   * Returns true if the Continue button is enabled.
   */
  async isContinueEnabled(): Promise<boolean> {
    return await this.continueButton.isEnabled();
  }

  /**
   * Returns true if the Continue button is visible on the page.
   */
  async isContinueVisible(): Promise<boolean> {
    return await this.continueButton.isVisible();
  }
  /**
   * Business-level action:
   * Accept policy and proceed to next step
   */
  async acceptPolicyAndContinue(): Promise<void> {
    logger.info("Accepting policy and proceeding via Continue");
    await this.acceptPolicy();
    await this.continueButton.waitFor({ state: "visible" });
    if (!(await this.continueButton.isEnabled())) {
      logger.error("Continue button is disabled after policy acceptance");
    }
    await this.clickContinue();
  }
  /**
   * Waits for the Agreements Login page to be fully loaded and ready for interaction.
   *
   * This ensures that the essential elements are visible before performing any actions:
   * - Email sign-up radio button
   * - Phone sign-up radio button
   * - Continue button
   *
   * Use this at the start of a test or flow to avoid flaky interactions.
   */
  async waitForPageReady(): Promise<void> {
    logger.info("Waiting for Agreements Login page to be ready");
    await Promise.all([
      this.signUpByEmailRadio.waitFor({ state: "visible" }),
      this.signUpByPhoneRadio.waitFor({ state: "visible" }),
      this.continueButton.waitFor({ state: "visible" }),
    ]);
  }

  /**
   * Waits for toast message to appear
   */
  async waitForToast(timeout: number = 5000): Promise<void> {
    logger.debug("Waiting for toast message to appear");
    await this.toastMessage.waitFor({ state: "visible", timeout });
  }
  /**
   * Returns the text of the toast message
   */
  async getToastText(): Promise<string> {
    logger.debug("Fetching toast message text");
    return (await this.toastMessage.textContent()) ?? "";
  }
  /**
   * Verifies that the toast message contains expected text
   */
  async verifyToastMessage(expectedText: string): Promise<boolean> {
    await this.waitForToast();
    const actualText = (await this.getToastText()).trim();
    const match = actualText.includes(expectedText);
    if (match) {
      logger.info(`Toast message verified: "${actualText}"`);
    } else {
      logger.error(
        `Toast message mismatch. Expected to include: "${expectedText}", actual: "${actualText}"`
      );
    }
    return match;
  }
}
