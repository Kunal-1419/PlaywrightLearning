import { test, expect } from '@playwright/test';
test('handle Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    // ways to select dropDown's

    // await page.locator('#country').selectOption({label : "India"})
    // await page.locator('#country').selectOption('India')
    // await page.locator('#country').selectOption({value: 'usa'})
    // await page.locator('#country').selectOption({index:3})
    // await page.selectOption('#country','India')

    const options1 = await page.$$('#country option')
    for (const i of options1) {
        let value = (await i.textContent())?.trim();

        if (value?.includes('France')) {
            await page.selectOption("#country", value)
            break;
        }
    }

    // Assertions In DropDown
    //1 ) Check number of options in dropdown
    // const options = await page.locator('#country option');
    // await expect(options).toHaveCount(10)

    //2 ) check number of options in dropdown array : 
    // const options = await page.$$('#country option')
    // console.log(options.length)
    // await expect(options.length).toBe(10);

    // 3) check presence of value in the dropdown
    // const content = await page.locator('#country').textContent();
    // console.log(content)
    // await expect(content?.includes('India')).toBeTruthy();

    // 4) check presence of value in dropdwon 

    const options = await page.$$('#country option')
    let status = false;
    for (const option of options) {
        // console.log(await option.textContent())
        let value = await option.textContent()
        if (value?.includes('France')) {
            status = true;
            break;
        }

    }
    expect(status).toBeTruthy();


    // await page.waitForTimeout(5000)
})