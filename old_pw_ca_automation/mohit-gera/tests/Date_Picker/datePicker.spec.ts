import { test, expect, Locator } from "@playwright/test";

test("handline Date Picker", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    let dateInput: Locator = page.locator('#datepicker');
    // await dateInput.fill('11/28/2009');
    // await page.waitForTimeout(2000);

    let date = "20";
    let month = "July";
    let year = "2021";

    const currentYear: Locator = page.locator('.ui-datepicker-year');
    const currentMonth: Locator = page.locator('.ui-datepicker-month');
    expect(dateInput).toBeVisible();
    await dateInput.click();

    while (true) {
        const selectedyear = await currentYear.innerText();
        const selectedMonth = await currentMonth.innerText();
        // console.log(selectedMonth);
        // console.log(selectedyear);
        if (month === selectedMonth && year === selectedyear) {
            break;
        }


        // Next 
        // let nextButton = page.locator('a.ui-datepicker-next');
        // await expect(nextButton).toBeVisible();
        // await expect(nextButton).toBeEnabled();
        // await nextButton.click();


        //    Prev 
        let prevButton = page.locator('a.ui-datepicker-prev')
        await expect(prevButton).toBeVisible();
        await expect(prevButton).toBeEnabled();
        await prevButton.click();
    }

    const dates: Locator[] = await page.locator('table.ui-datepicker-calendar>tbody>tr>td').all();
    for (let dt of dates) {
        if (await dt.innerText() === date) {
            await dt.click();
            break;
        }
    }
    await page.waitForTimeout(3000);
})
