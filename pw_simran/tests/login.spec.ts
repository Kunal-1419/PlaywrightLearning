import { test, expect } from '@playwright/test';

test('login with username and password', async ({ page}) =>{
  await page.goto('https://int-eu01.order.marykayintouch.de/on/demandware.store/Sites-marykayintouch-de-Site/de_DE/Login-Show');
   await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).click();
   await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).fill('411B8114-8AB2-4A42-9DBB-22F3B9C7E5DE');
   await page.getByRole('textbox', { name: 'Passwort *' }).click();
   await page.getByRole('textbox', { name: 'Passwort *' }).fill('Mk_12345');
   await page.getByRole('button', { name: 'Anmeldung' }).click();










   


//    await page.waitForURL('https://int-eu01.order.marykayintouch.de/home?lang=de_DE&registration=false', { timeout: 10000 });
//    await page.getByRole('banner').getByRole('combobox', { name: 'Gib einen Suchbegriff oder' }).click();
//    await page.getByRole('banner').getByRole('combobox', { name: 'Gib einen Suchbegriff oder' }).fill('10222939');
//    await page.getByRole('link', { name: 'Mary Kay<sup>&reg;</sup>' }).click();
//    await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).click();
//    await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).fill('5');
//    await page.getByRole('link', { name: 'Bestellung überprüfen' }).click();
//    await page.waitForURL('https://int-eu01.order.marykayintouch.de/cart?lang=de_DE', { timeout: 10000 });
//    await page.getByRole('link', { name: 'weiter' }).click();
//    //await page.goto('https://int-eu01.order.marykayintouch.de/checkout?lang=de_DE&stage=contests#contests');
//    //await page.getByRole('button', { name: 'Weiter' }).click();
//    await page.waitForURL('https://int-eu01.order.marykayintouch.de/checkout?lang=de_DE&stage=bonuses#bonuses', { timeout: 10000 });
//    await page.getByRole('button', { name: 'Weiter' }).click();
//    await page.waitForURL('https://int-eu01.order.marykayintouch.de/checkout?lang=de_DE&stage=shipping#shipping', { timeout: 10000 });
//    await page.getByRole('button', { name: 'Weiter zur Zahlung' }).click();
//    await page.waitForURL('https://int-eu01.order.marykayintouch.de/checkout?lang=de_DE&stage=payment#payment', { timeout: 10000 });
//    await page.locator('label').filter({ hasText: 'Hiermit akzeptiere ich die' }).click();
//    await page.getByRole('button', { name: 'Bestellung aufgeben' }).click();
  // await expect(page).toHaveURL(/home/);

  // await page.getByRole('combobox', { name: /Suchbegriff/ })
  //   .fill('10222939');

  // await page.getByRole('link', { name: /Mary Kay®/ }).click();

  // await page.getByRole('spinbutton').fill('5');

  // await page.getByRole('link', { name: 'Bestellung überprüfen' }).click();

  // await expect(page).toHaveURL(/cart/);

  // await page.getByRole('button', { name: 'weiter' }).click();

  // await page.getByRole('button', { name: 'weiter zur Zahlung' }).click();

  // await page.locator('label', { hasText: 'Hiermit akzeptiere ich die' }).click();

  // await page.getByRole('button', { name: 'Bestellung aufgeben' }).click();

  // await expect(page.getByText(/Bestellung/)).toBeVisible();

})

