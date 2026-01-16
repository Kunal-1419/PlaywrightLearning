import { Page, Locator, expect } from '@playwright/test';
import { ENV } from '../../utils/env/env.ts';

export class AgreementsLoginPage {
  readonly page: Page;

  // Locators
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // ⚠️ Update selectors if Salesforce DOM changes
    this.usernameInput = page.locator('#signup-consultantnumber-10');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button:has-text("Login"), input[value="Login"]');
    this.forgotPasswordLink = page.locator('text=Forgot');
    this.pageHeading = page.locator('h1');
  }

  /** Navigate to Agreements Login Page */
  async open() {
    await this.page.goto(ENV.agreementsLoginUrl);
  }

  /** Login action */
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Assertion helpers */
  async verifyPageLoaded() {
    await expect(this.usernameInput).toBeVisible();
    //await expect(this.passwordInput).toBeVisible();
  }
}
