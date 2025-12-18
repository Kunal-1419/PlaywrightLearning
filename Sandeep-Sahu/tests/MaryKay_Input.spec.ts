import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://int-eu01.order.marykayintouch.de/on/demandware.store/Sites-marykayintouch-de-Site/de_DE/Login-Show');
  await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).click();
  await page.getByRole('textbox', { name: 'Consultant-Nummer *' }).fill('AF1FC77A-8CD1-4925-B281-D6D72A782B7C');
  await page.getByRole('textbox', { name: 'Passwort *' }).click();
  await page.getByRole('textbox', { name: 'Passwort *' }).fill('Mk_123456');
  await page.getByRole('textbox', { name: 'Passwort *' }).click();
  await page.getByRole('textbox', { name: 'Passwort *' }).fill('Mk_12345');
  await page.getByRole('button', { name: 'Anmeldung' }).click();
  await page.getByRole('combobox', { name: 'Gib einen Suchbegriff oder' }).click();
  await page.getByRole('combobox', { name: 'Gib einen Suchbegriff oder' }).fill('10222939');
  await page.locator('#site-simpleSearch').getByRole('link', { name: 'Mary Kay® Clear Brow Styling' }).click();
  await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).click();
  await page.getByRole('spinbutton', { name: 'Mary Kay<sup>&reg;</sup>' }).fill('5');
  await page.getByRole('button', { name: 'Produktdetails' }).click();
  await page.getByRole('link', { name: 'Bestellung überprüfen' }).click();
});