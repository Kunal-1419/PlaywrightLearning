import { test, expect } from '@playwright/test';

test('Home page', async ({ page }) => {
  await page.goto('https://int-eu01.order.marykayintouch.de/on/demandware.store/Sites-marykayintouch-de-Site/de_DE/Login-Show')

  const pageTitle = await page.title();
  console.log('Page title is :', pageTitle)

  const pageURL = await page.url();
  console.log('Page URL is :', pageURL)

  await expect(page).toHaveTitle(pageTitle)
  await expect(page).toHaveURL(pageURL)

  await page.fill('#login-form-email', '7803D0B0-E3B0-41F0-A1DC-68739BF9F1FC')
  await page.fill('#login-form-password', 'Mk_12345')
  await page.click('//button[@class="btn btn-block btn-primary lockable-btn automation-login-loginSubmit"]')
  await page.waitForSelector("//div[@class='menu-group text-lg-center']", { timeout: 20000 });


  // await page.evaluate(()=>{
  //   window.location.href="https://int-eu01.order.marykayintouch.de/opos?lang=de_DE'"
  // })


  await page.waitForTimeout(9000);

  await page.getByRole('menuitem').nth(0).hover();

  await page.click("//a[contains(text(),'Listenbestellschein')]")


  // await page.waitForTimeout(40000);
  // await page.waitForSelector('//span[@class="expand-label"]',{timeout : 20000});
  // await page.click('//span[@class="expand-label"]')

  await page.locator('.expand-label').click();

  // Correct locator
  const totalButton = page.locator("//div[@class='card-body']//input[not(@disabled)]");
  const TBcount = await totalButton.count();

  const totalButtonDisabled = page.locator("//div[@class='card-body']//input[@disabled]");
  const TBDcount = await totalButtonDisabled.count();

  console.log("Total buttons: ", TBcount);
  console.log("Total disabled buttons: ", TBDcount);

  const randomNumer = Math.floor(Math.random()*(Math.floor(Math.random() * TBcount) + 1))+1;
  console.log(randomNumer);

  const selectedIndex: number[] = [];
  while (selectedIndex.length < randomNumer) {
    const randomIndex = Math.floor(Math.random() * TBcount);
    if (!selectedIndex.includes(randomIndex)) {
      selectedIndex.push(randomIndex);
    }
  }

  for (const i of selectedIndex) {

    const inputbox = totalButton.nth(i);
    await inputbox.fill("1");
    console.log(`Entered 1 in input index: ${i}`);
  }

  await page.waitForTimeout(10000);

  const sectionOne = await page.locator("//span[@class='value section-1-retail']").textContent();
  await expect(page.getByText(sectionOne!)).toBeVisible();
  console.log(sectionOne);
  await page.click("//a[@class='btn btn-secondary btn-block review-order-btn lockable-btn']")
  await page.getByRole('button', { name: 'weiter' }).click();

  const BonusPage =  await page.locator('.bonuses-promotions');
  await expect (BonusPage).toBeVisible();
  
})


