import { test, expect } from '@playwright/test';
import { DateUtils, DataGenerator, SoftAssert } from 'pw_ca_playwright_utils'

test('JFrog', async ({ page }) => {
    const dateUtils = new DateUtils()
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#name').fill(DataGenerator.randomString(6))
    await page.locator('#email').fill(DataGenerator.randomFirstName() + DataGenerator.randomInt(3, 4) + '@gmail.com')
    await page.locator('#phone').fill(DataGenerator.randomTenDigitNumber())
    await page.locator('#textarea').fill(DataGenerator.randomAlphaNumeric(6) + DataGenerator.randomInt(2) + "  " + DataGenerator.randomString())
    const radioCheckbox = await page.locator(`(//div[@class='form-check form-check-inline']//input)`).count();
    for (let index = 1; index <= radioCheckbox; index++) {
        await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`).check();
        await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`)).toBeChecked();
        await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[${index}]`).isChecked()).toBeTruthy();
    }
    await expect(await page.locator(`(//div[@class='form-check form-check-inline']//input)[1]`).isChecked()).toBeFalsy();
    // await page.waitForTimeout(5000);
    await page.locator('#country').selectOption({ label: 'India' })

    const date = DateUtils.today();
    const arr = date.split('-')  // one array

    const yy = arr[0]
    const mm = arr[1]
    const dd = arr[2]

    const newdate = `${mm}/${dd}/${yy}`
    // const newdate2= `${dd}/${mm}/${yy}`
    console.log(date)
    console.log(newdate)
    await page.locator('#datepicker').type(newdate, { delay: 100 })
    await expect.soft(page.locator("//h2[contains(text(),'Upload')]")).toHaveText('Upload Files')
})