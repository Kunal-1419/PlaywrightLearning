import { Page, Locator, expect } from "@playwright/test";
import { logger } from "../utils/logger/logger";

/**
 * BasePage
 * --------
 * This class contains all common browser-level and UI-level utilities
 * that are shared across multiple Page Object Models (POMs).
 *
 * All page classes should extend this class to avoid duplication
 * and to ensure consistent behavior across the test framework.
 */
export abstract class BasePage {
  protected readonly page: Page;

  /**
   * Optional toast locator.
   * Child pages can assign this if toast messages are present.
   */
  //protected toastMessage?: Locator;

  constructor(page: Page) {
    this.page = page;
    logger.debug(`${this.constructor.name} initialized`);
  }

  // =====================
  // Navigation & Page State
  // =====================

  /**
   * Navigates to a given URL.
   */
  async goto(url: string): Promise<void> {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Waits until the current URL matches the provided pattern.
   * Useful for page identity verification.
   */
  async waitForUrl(pattern: RegExp): Promise<void> {
    logger.debug(`Waiting for URL to match: ${pattern}`);
    await expect(this.page).toHaveURL(pattern);
  }

  /**
   * Waits for DOMContentLoaded event.
   * Ensures basic HTML is loaded (but not necessarily network idle).
   */
  async waitForDomReady(): Promise<void> {
    logger.debug("Waiting for DOMContentLoaded");
    await this.page.waitForLoadState("domcontentloaded");
  }

  // =====================
  // Generic Wait Helpers
  // =====================

  /**
   * Waits until a locator becomes visible.
   */
  protected async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible" });
  }

  /**
   * Waits until multiple locators are visible in parallel.
   * Helps reduce flakiness and improves performance.
   */
  protected async waitForMultipleVisible(
    locators: Locator[],
  ): Promise<void> {
    await Promise.all(
      locators.map(locator =>
        locator.waitFor({ state: "visible" }),
      ),
    );
  }

  // =====================
  // Click Safety
  // =====================

  /**
   * Safely clicks a button only if it is enabled.
   * Prevents silent failures and flaky tests.
   */
  protected async safeClick(
    button: Locator,
    buttonName = "button",
  ): Promise<void> {
    if (!(await button.isEnabled())) {
      logger.error(`${buttonName} is disabled`);
      throw new Error(`${buttonName} is disabled`);
    }

    logger.step(`Clicking ${buttonName}`);
    await button.click();
  }

  // =====================
  // Toast Handling (Common UX Pattern)
  // =====================

  

  // =====================
  // Page Contract
  // =====================

  /**
   * Each page must implement its own readiness logic.
   * This enforces consistency and prevents flaky tests.
   */
  abstract waitForPageReady(): Promise<void>;
}
