import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.loginButton = page.locator('input[value="Log in"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.errorMessage = page.locator('.validation-summary-errors');
  }

  async gotoLoginPage() {
    await this.page.goto('https://demowebshop.tricentis.com/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyValidLogin() {
    await expect(this.logoutLink).toBeVisible({ timeout: 5000 });
  }

  async verifyInvalidLogin() {
    await expect(this.errorMessage).toBeVisible({ timeout: 5000 });
    await expect(this.page).toHaveURL('https://demowebshop.tricentis.com/login');
  }
}
