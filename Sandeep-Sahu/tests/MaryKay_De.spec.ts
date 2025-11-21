import {test, expect} from '@playwright/test';
test ('Home page', async ({page})=>{
  await page.goto('https://int-eu01.order.marykayintouch.de/on/demandware.store/Sites-marykayintouch-de-Site/de_DE/Login-Show')

  const pageTitle =await page.title();
  console.log('Page title is :',pageTitle)

  const pageURL = await page.url();
  console.log('Page URL is :',pageURL)

  await expect(page).toHaveTitle(pageTitle)
  await expect(page).toHaveURL(pageURL)

})