import { Page, expect } from '@playwright/test';
import { logger } from '../utils/logger/logger';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  async waitForUrl(pattern: RegExp) {
    logger.debug(`Waiting for URL to match: ${pattern}`);
    await expect(this.page).toHaveURL(pattern);
  }

  async waitForDomReady() {
    logger.debug('Waiting for DOMContentLoaded');
    await this.page.waitForLoadState('domcontentloaded');
  }
}
