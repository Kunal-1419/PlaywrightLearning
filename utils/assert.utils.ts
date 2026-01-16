import { expect, Locator } from '@playwright/test';
import { logger } from './logger/logger';

/**
 * AssertUtils
 * -----------
 * Centralized assertion helpers to:
 *  - Improve readability
 *  - Add logging
 *  - Reduce duplicated expect() logic
 */
export class AssertUtils {

  /**
   * Assert element is visible on the page
   */
  static async visible(locator: Locator, message?: string): Promise<void> {
    logger.debug(`Asserting element is visible`);
    await expect(locator, message).toBeVisible();
  }

  /**
   * Assert element is hidden
   */
  static async hidden(locator: Locator, message?: string): Promise<void> {
    logger.debug(`Asserting element is hidden`);
    await expect(locator, message).toBeHidden();
  }

  /**
   * Assert element is enabled
   */
  static async enabled(locator: Locator, message?: string): Promise<void> {
    logger.debug(`Asserting element is enabled`);
    await expect(locator, message).toBeEnabled();
  }

  /**
   * Assert element is disabled
   */
  static async disabled(locator: Locator, message?: string): Promise<void> {
    logger.debug(`Asserting element is disabled`);
    await expect(locator, message).toBeDisabled();
  }

  /**
   * Assert element has exact text
   */
  static async hasText(locator: Locator, text: string): Promise<void> {
    logger.debug(`Asserting element has text: "${text}"`);
    await expect(locator).toHaveText(text);
  }

  /**
   * Assert element contains text
   */
  static async containsText(locator: Locator, text: string): Promise<void> {
    logger.debug(`Asserting element contains text: "${text}"`);
    await expect(locator).toContainText(text);
  }

  /**
   * Assert checkbox or radio is checked
   */
  static async checked(locator: Locator): Promise<void> {
    logger.debug(`Asserting element is checked`);
    await expect(locator).toBeChecked();
  }

  /**
   * Assert element value
   */
  static async hasValue(locator: Locator, value: string): Promise<void> {
    logger.debug(`Asserting element has value: "${value}"`);
    await expect(locator).toHaveValue(value);
  }

  /**
   * Assert element count
   */
  static async count(locator: Locator, expected: number): Promise<void> {
    logger.debug(`Asserting element count is: ${expected}`);
    await expect(locator).toHaveCount(expected);
  }
}
