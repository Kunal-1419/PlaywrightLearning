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

  await page.pause();


  // await page.waitForTimeout(40000);
  // await page.waitForSelector('//span[@class="expand-label"]',{timeout : 20000});
  // await page.click('//span[@class="expand-label"]')

  const expandLabel = page.locator('#btn-expand-global').first();
  await expect(expandLabel).toBeVisible();
  await expandLabel.click();

  // Correct locator
  const totalButton = page.locator("//div[@class='card-body']//input[not(@disabled)]");
  const TBcount = await totalButton.count();

  const totalButtonDisabled = page.locator("//div[@class='card-body']//input[@disabled]");
  const TBDcount = await totalButtonDisabled.count();

  console.log("Total buttons: ", TBcount);
  console.log("Total disabled buttons: ", TBDcount);

  const randomNumer = Math.floor(Math.random() * (Math.floor(Math.random() * TBcount) + 1)) + 1;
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


  await page.waitForTimeout(10000);

  const WarningPopUp = await page.getByRole('button', { name: 'Ja' })

  if (await WarningPopUp.count() > 0) {
    await WarningPopUp.click();
  }



  const CartPage = await page.locator('.remove-btn-lg.remove-product.clear-bag-btn');
  await expect(CartPage).toBeVisible();

  await CartPage.click();



  const clearBag = await page.locator('.cart-clearbag-confirmation-btn.btn-block');
  await expect(clearBag).toBeVisible();

  await clearBag.click();


  await expect(page.locator("//a[@title='Home']//img")).toBeVisible();
  await page.locator("//a[@title='Home']//img").click();


  // await expect(page.locator('.menu-group.text-lg-center')).toBeVisible();
  await page.goto('https://int-eu01.order.marykayintouch.de/home?lang=de_DE')


  const GlobalHeader = page.locator('.form-control.search-field');
  await GlobalHeader.click();
  await GlobalHeader.type('10222939', { delay: 150 })

  const ProductSuggetion = await page.locator("//div[@class='col name']//a[contains(text(),'Mary Kay')]")
  ProductSuggetion.click();
  await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).click();
  await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).fill('5');
  await page.getByRole('button', { name: 'Produktdetails' }).click();
  await page.click("//a[@class='btn btn-secondary btn-block review-order-btn lockable-btn']")
  await page.waitForTimeout(10000);
  await page.getByRole('button', { name: 'weiter' }).click()
  await page.locator("//button[contains(@class,'automation-bonus-continueButton')]").click();
  await page.locator("//a[@class='btn-add-new']").click();
  const NewAddressForm = await page.locator(".modal-content.new-address-form");
  await expect(NewAddressForm).toBeVisible();


})


