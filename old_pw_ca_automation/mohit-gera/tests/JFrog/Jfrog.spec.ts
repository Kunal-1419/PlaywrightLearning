import { test } from '@playwright/test';
import {SoftAssert,DateUtils,DataGenerator,ConversionUtils} from 'pw_ca_playwright_utils';

test('JFrog utilities', async ({ page }) => {
  const softAssert = new SoftAssert(page);

  await page.goto('https://testautomationpractice.blogspot.com/');


  await softAssert.toBe(
    await page.title(),
    'Automation Testing Practice',
    'Page Title Not Matched'
  );

  await softAssert.toHaveText(
    page.locator('h1'),
    'Automation Testing Practice',
    'Main heading Not Matched'
  );

  const fullName = DataGenerator.randomFullName();
  const phoneNumber = DataGenerator.randomTenDigitNumber();
  const randomSalary = DataGenerator.randomFloat(30000, 100000, 2);

  await page.fill('#name', fullName);
  await page.fill('#phone', phoneNumber);

  await softAssert.toBeTruthy(
    await page.inputValue('#name'),
    'Name field is empty'
  );

  const phoneAsNumber = ConversionUtils.stringToInt(phoneNumber);

  await softAssert.toBe(
    phoneAsNumber.toString().length,
    10,
    'Phone number conversion failed or incorrect length'
  );

  const salaryAsString = ConversionUtils.intToString(
    Math.floor(randomSalary)
  );

  await softAssert.toBeTruthy(
    salaryAsString.length > 0,
    'Salary conversion to string failed'
  );

  await page.locator('#male').check();
  await page.locator('#sunday').check();

  await softAssert.toBeTruthy(
    await page.locator('#male').isChecked(),
    'Male radio button not selected'
  );

  await softAssert.toBeTruthy(
    await page.locator('#sunday').isChecked(),
    'Sunday checkbox not selected'
  );

  const today = DateUtils.today();
  const futureDate = DateUtils.futureDate(5);
  const pastDate = DateUtils.pastDate(5);

  await softAssert.toBeTruthy(
    DateUtils.isBefore(today, futureDate),
    'DateUtils.isBefore validation failed'
  );

  await softAssert.toBeTruthy(
    DateUtils.isAfter(today, pastDate),
    'DateUtils.isAfter validation failed'
  );

  await softAssert.toBeTruthy(
    DateUtils.isBetween(today, pastDate, futureDate),
    'DateUtils.isBetween validation failed'
  );

  await page.selectOption('#country', 'india');
  const selectedCountry = await page.locator('#country').inputValue();

  await softAssert.toBe(
    selectedCountry,
    'india',
    'Country dropdown selection failed'
  );

  softAssert.assertAll();
});
