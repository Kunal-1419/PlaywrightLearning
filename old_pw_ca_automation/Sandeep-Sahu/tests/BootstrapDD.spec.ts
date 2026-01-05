import {test, expect} from '@playwright/test';
test('Bootstrap Dropdown', async ({page})=> {
    await page.goto('https://www.w3schools.com/bootstrap/bootstrap_dropdowns.asp')
    await page.locator('#menu1').click();
    // const options = await page.locator("//div[@class='dropdown open']//ul[@role='menu']/li")
    // await expect(options).toHaveCount(5)

    const options = await page.$$("//div[@class='dropdown open']//ul[@role='menu']/li")
    await expect(options.length).toBe(5)

    for (let i of options){
        const value = await i.textContent();
        if(value?.includes("HTML") || value?.includes("JavaScript")){
            await page.waitForTimeout(2000);
            await i.hover();
            break;
        }
    }

    await page.waitForTimeout(2000)
})