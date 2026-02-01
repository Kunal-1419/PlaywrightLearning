import { test, expect } from "@playwright/test";
import { logger } from "../utils/logger/logger";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  logger.info(`Navigating to: https://playwright.dev/`);
  logger.step(`Navigating to: https://playwright.dev/`);
  logger.error(`Navigating to: https://playwright.dev/`);
  logger.debug(`Navigating to: https://playwright.dev/`);
  logger.warn(`Navigating to: https://playwright.dev/`);

  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});
