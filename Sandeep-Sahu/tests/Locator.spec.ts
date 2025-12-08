import {test,expect} from '@playwright/test';
test('Locators', async ({page}) => {

  await page.goto('https://demoblaze.com/')

  // click on login button -- property
  // await page.locator('id=login2').click()
  await page.click('id=login2');
  
  await page.locator('#loginusername').fill("Sandeep21");
  await page.fill('#loginpassword',"Sandeep")

  await page.click("//button[contains(text(),'Log in')]")

  const LogOutB = await page.locator('#logout2')

  await expect(LogOutB).toBeVisible();

  await page.close();

})