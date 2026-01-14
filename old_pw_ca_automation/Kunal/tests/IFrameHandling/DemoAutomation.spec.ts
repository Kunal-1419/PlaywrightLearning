import { Demo_AutomationPages } from "../helpers/Demo_AutomationPages";
import {test, expect} from "@playwright/test"

test('IFrame Handling', async ({page}) => {
    const demoAutomationPage = new Demo_AutomationPages(page);
    await demoAutomationPage.goto(page, demoAutomationPage.iFrameurl);
    await demoAutomationPage.singleIFrameButton.click();
    await expect(demoAutomationPage.singleIFrameHeading).toBeVisible();
    await demoAutomationPage.singleIFrameInput.fill("Single IFrame Example");
    await page.waitForTimeout(5000);

    await demoAutomationPage.nestedIFrameButton.click();
    await expect(demoAutomationPage.nestedIFrameFistLevelHeading).toBeVisible();
    await expect(demoAutomationPage.nestedIFrameSecondLevelHeading).toBeVisible();
    await demoAutomationPage.nestedIFrameSecondLevelInput.fill("Nested IFrame Example");
    await page.waitForTimeout(5000);
});