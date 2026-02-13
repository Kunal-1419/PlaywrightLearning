import {test,expect} from "@playwright/test";

test("Autowaiting And Timeout",async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(page.locator("h2.topic-html-content-header")).toBeVisible();

    await page.locator("input.search-box-text.ui-autocomplete-input").fill("Laptop");
    await page.locator("input.button-1.search-box-button").click();

})