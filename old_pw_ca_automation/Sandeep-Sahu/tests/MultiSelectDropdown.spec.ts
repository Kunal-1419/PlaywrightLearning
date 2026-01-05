import {test, expect} from '@playwright/test';
test('MultiSelect Dropdown', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    // await page.selectOption('#colors',['Blue','Red','Yellow'])
    // 1) check number option in dropdown

    // const options = await page.locator('#colors option')
    // await expect(options).toHaveCount(7);

    // const options = await page.$$('#colors option')
    // console.log(options.length);
    // await expect(options.length).toBe(7)
    
     const options = await page.$$('#colors option')
     let status = false;
     for(const i of options){
        let value = (await i.textContent())?.trim();
        if(value?.includes('Blue')){
            await page.selectOption('#colors',value!)
            status =true;
            break;
        }

         }
    await expect(status).toBeTruthy();
    await page.waitForTimeout(5000)
    
})