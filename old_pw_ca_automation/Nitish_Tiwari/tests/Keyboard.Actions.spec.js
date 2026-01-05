import {test,expect} from '@playwright/test';

test('KeyBoard actions', async({page}) =>{
    await page.goto ('https://gotranscript.com/text-compare') //navigating to site

    await page.type('[name="text1"]', 'Test keyboard inputs')

    //To select all the text
    await page.keyboard.press('Control+A');
    //To copy all the text
    await page.keyboard.press('Control+C');
    //To change the tab
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    //To paste all the text
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(5000);
})