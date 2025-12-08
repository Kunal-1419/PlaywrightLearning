import { test, expect } from '@playwright/test';

test('LocatingMultipleElement', async ({ page }) => {
  
  await page.goto('https://demoblaze.com/');

;
  await page.waitForSelector("//div[@id='tbodyid']//div//h4")

  const productName = await page.$$("//div[@id='tbodyid']//div//h4")
  let index = 0
  for (const i of productName){
    const producttext = await i.textContent();
    console.log("At index "+index+" "+producttext);
    index++;
  }
});
