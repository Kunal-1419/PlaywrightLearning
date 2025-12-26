import { test, expect } from '@playwright/test';

test('login with username and password', async ({ page}) =>{
  await page.goto('https://int-eu01.order.marykayintouch.de/on/demandware.store/Sites-marykayintouch-de-Site/de_DE/Login-Show');
   await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).click();
   await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).fill('411B8114-8AB2-4A42-9DBB-22F3B9C7E5DE');
   await page.getByRole('textbox', { name: 'Passwort *' }).click();
   await page.getByRole('textbox', { name: 'Passwort *' }).fill('Mk_12345');
   await page.getByRole('button', { name: 'Anmeldung' }).click();





})

