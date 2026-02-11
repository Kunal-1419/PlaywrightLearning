import { test } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
import { LoginPage } from '../pages/LoginPage';

type LoginTestData = {
  email: string;
  password: string;
  validity: string;
};

// Read CSV data
const csvPath = 'tests/Parameterize/testdata/data.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8');

const records = parse(fileContent, {
  columns: true,
  skip_empty_lines: true
}) as LoginTestData[];

test.describe('Login data driven test - CSV', () => {

  for (const data of records) {

    test(`Login test with email: "${data.email}" and password: "${data.password}"`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.gotoLoginPage();
      await loginPage.login(data.email, data.password);

      if (data.validity.toLowerCase() === 'valid') {
        await loginPage.verifyValidLogin();
      } else {
        await loginPage.verifyInvalidLogin();
      }
    });

  }
});
