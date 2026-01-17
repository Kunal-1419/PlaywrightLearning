import { Page, Locator, expect } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";

export class PasswordUpdatePage extends BasePage {
  // ===== Locators =====
  readonly verificationCodeText: Locator;
  readonly verificationCodeInput: Locator;
  readonly resendCodeLink: Locator;

  readonly newPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly showPasswordToggle: Locator;

  readonly submitButton: Locator;

  readonly passwordRulesSection: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    super(page);
    logger.debug("PasswordUpdatePage initialized");
    this.verificationCodeInput = page.locator(
      "//lightning-input[contains(@class,'automation-cmtIntouchResetPassword-verificationCode')]//input",
    );
    // TODO: Add locator once available
    this.resendCodeLink = page.locator("");
    this.verificationCodeText = page.locator(
      "//p[contains(@class,'automation-cmtIntouchResetPassword-maskedText')]//strong",
    );
    // Password fields
    this.newPasswordInput = page.locator('input[accesskey="newPwd"]');
    this.confirmPasswordInput = page.locator('input[accesskey="verifyPwd"]');
    // TODO: Add locator once available
    this.showPasswordToggle = page.locator("");

    // Submit
    this.submitButton = page.getByRole("button", { name: "Submit" });

    // Password rules
    // TODO: Add locator once available
    this.passwordRulesSection = page.locator("");
    // TODO: Add locator once available
    this.toastMessage = page.locator('.toastMessage');
  }

  // ===== Page Readiness =====

  /**
   * Waits until the Password Update page is fully ready for interaction.
   */
  async waitForPageReady(): Promise<void> {
    logger.info("Waiting for Password Update page to be ready");
    await Promise.all([
      this.verificationCodeInput.waitFor({ state: "visible" }),
      this.newPasswordInput.waitFor({ state: "visible" }),
      this.confirmPasswordInput.waitFor({ state: "visible" }),
      this.submitButton.waitFor({ state: "visible" }),
    ]);
  }

  // ===== Verification Code =====

  /**
   * Enter verification code received by user.
   */
  async enterVerificationCode(code: string): Promise<void> {
    logger.step(`Entering verification code: ${code}`);
    await this.verificationCodeInput.fill(code);
  }

  /**
   * Click on Resend verification code link.
   */
  async resendVerificationCode(): Promise<void> {
    logger.step("Clicking Resend verification code link");
    await this.resendCodeLink.click();
  }

  // ===== Password Actions =====

  /**
   * Enter new password.
   */
  async enterNewPassword(password: string): Promise<void> {
    logger.step("Entering new password");
    await this.newPasswordInput.fill(password);
  }

  /**
   * Enter password confirmation.
   */
  async enterConfirmPassword(password: string): Promise<void> {
    logger.step("Entering confirm password");
    await this.confirmPasswordInput.fill(password);
  }

  /**
   * Toggle password visibility (Show / Hide).
   */
  async togglePasswordVisibility(): Promise<void> {
    logger.debug("Toggling password visibility");
    await this.showPasswordToggle.click();
  }

  // ===== Submit =====

  /**
   * Click Submit button.
   */
  async clickSubmit(): Promise<void> {
    if (!(await this.isSubmitEnabled())) {
      throw new Error("Submit button is disabled, cannot proceed");
    }
    logger.step("Clicking Submit button");
    await this.submitButton.click();
  }

  /**
   * Returns true if Submit button is enabled.
   */
  async isSubmitEnabled(): Promise<boolean> {
    return await this.submitButton.isEnabled();
  }

  // ===== Business-Level Flow =====

  /**
   * Complete password setup flow.
   */
  async completePasswordSetupUsingUICode(newPassword: string): Promise<void> {
    logger.info("Completing password update flow using UI verification code");

    const code = await this.getVerificationCodeFromUI();
    await this.enterVerificationCode(code);
    await this.enterNewPassword(newPassword);
    await this.enterConfirmPassword(newPassword);

    if (!(await this.isSubmitEnabled())) {
      logger.error("Submit button is disabled after entering password details");
    }

    await this.clickSubmit();
  }

  /**
   * Reads verification code displayed on the page.
   */
  async getVerificationCodeFromUI(): Promise<string> {
    logger.debug("Reading verification code from UI");

    const code = (await this.verificationCodeText.textContent())?.trim();

    if (!code) {
      logger.error("Verification code not found on page");
      throw new Error("Verification code is missing on UI");
    }

    logger.info(`Verification code read from UI: ${code}`);
    return code;
  }
  /**
   * Returns the text of the toast message
   */
  async getToastText(): Promise<string> {
    logger.debug("Fetching toast message text");
    return (await this.toastMessage.textContent()) ?? "";
  }
  /**
   * Waits for toast message to appear
   */
  async waitForToast(timeout: number = 30000): Promise<void> {
    logger.debug("Waiting for toast message to appear");
    await this.toastMessage.waitFor({ state: "visible", timeout });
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
  async verifyOnPasswordUpdatePage(): Promise<void> {
    logger.step("Verifying Password Update page");
    await expect(this.page).toHaveURL(/intouch-reset-password/);
  }
}
