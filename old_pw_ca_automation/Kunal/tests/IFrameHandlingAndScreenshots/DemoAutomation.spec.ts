import { Demo_AutomationPages } from "../../helpers/Demo_AutomationPages";
import {test, expect} from "@playwright/test"
import { pathGeneratorForScreenshot } from "../../helpers/Helpers";
import path from "path";
import { logger } from "../../helpers/Logger/logger";

test.only('IFrame Handling', async ({page}, testInfo) => {
    const log = new logger(testInfo.title);
    const demoAutomationPage = new Demo_AutomationPages(page);
    await demoAutomationPage.goto(page, demoAutomationPage.iFrameurl);
    //Viewport Screenshot
    await page.screenshot({path: pathGeneratorForScreenshot("DemoAutomationoViewport", testInfo.title)});
    log.info('Viewport Screenshot taken and logged');
    await demoAutomationPage.singleIFrameButton.click();
    await expect(demoAutomationPage.singleIFrameHeading).toBeVisible();
    await demoAutomationPage.singleIFrameInput.fill("Single IFrame Example");

    await demoAutomationPage.nestedIFrameButton.click();
    await expect(demoAutomationPage.nestedIFrameFistLevelHeading).toBeVisible();
    await expect(demoAutomationPage.nestedIFrameSecondLevelHeading).toBeVisible();
    await demoAutomationPage.nestedIFrameSecondLevelInput.fill("Nested IFrame Example");
    //Full Page Screenshot
    await page.screenshot({path: pathGeneratorForScreenshot("DemoAutomationoFullPage", testInfo.title), fullPage: true});
    log.info('Full page Screenshot taken and logged');
    //Element Screenshot
    await demoAutomationPage.MultipleFrameContainer.screenshot({path: pathGeneratorForScreenshot("DemoAutomatioinNestedFrame", testInfo.title)});
    log.info('Element Screenshot taken and logged');
});