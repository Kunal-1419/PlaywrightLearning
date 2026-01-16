import { Page, Locator } from '@playwright/test';
import path from 'path';
import { logger } from './logger/logger';
import { FileUtils } from './file/file.utils';

/**
 * ScreenshotUtils
 * ----------------
 * Central utility to capture screenshots during test execution.
 * Supports:
 *  - Full page screenshots
 *  - Viewport screenshots
 *  - Element-only screenshots
 *  - Automatic timestamping
 *  - Centralized storage
 */
export class ScreenshotUtils {

  /** Root directory for all screenshots */
  private static readonly SCREENSHOT_DIR = 'artifacts/screenshots';

  /**
   * Builds a screenshot file path with timestamp.
   * @param name Logical screenshot name (test/step name)
   */
  private static buildPath(name: string): string {
    FileUtils.ensureDir(this.SCREENSHOT_DIR);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    return path.join(this.SCREENSHOT_DIR, `${name}-${timestamp}.png`);
  }

  /**
   * Capture full page screenshot (entire scrollable page).
   * Best used for:
   *  - Failures
   *  - Debugging layout issues
   */
  static async fullPage(page: Page, name: string): Promise<void> {
    const filePath = this.buildPath(name);
    logger.info(`📸 Capturing full page screenshot: ${filePath}`);

    await page.screenshot({
      path: filePath,
      fullPage: true,
    });
  }

  /**
   * Capture viewport screenshot (visible area only).
   * Best used for:
   *  - Visual validation
   *  - Performance-sensitive runs
   */
  static async viewport(page: Page, name: string): Promise<void> {
    const filePath = this.buildPath(name);
    logger.info(`📸 Capturing viewport screenshot: ${filePath}`);

    await page.screenshot({
      path: filePath,
      fullPage: false,
    });
  }

  /**
   * Capture screenshot of a specific element.
   * Best used for:
   *  - Validating UI components
   *  - Debugging broken elements
   * 
   * @param locator Playwright locator of the element
   */
  static async element(
    locator: Locator,
    name: string
  ): Promise<void> {
    const filePath = this.buildPath(name);
    logger.info(`📸 Capturing element screenshot: ${filePath}`);

    await locator.screenshot({
      path: filePath,
    });
  }

  /**
   * Capture screenshot safely (never fails test).
   * Useful inside catch blocks or hooks.
   */
  static async safeFullPage(page: Page, name: string): Promise<void> {
    try {
      await this.fullPage(page, name);
    } catch (error) {
      logger.warn(`⚠️ Failed to capture screenshot: ${name}`);
      logger.debug(String(error));
    }
  }
}
