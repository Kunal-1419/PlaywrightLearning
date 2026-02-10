import { test } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/LoginPage';

// Read JSON data
const jsonPath = 'tests/Parameterize/testdata/data.json';
const loginData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

test.describe('Login data driven test - JSON', () => {

  for (const { email, password, validity } of loginData) {

    test(`Login test with email: "${email}" and password: "${password}"`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.gotoLoginPage();
      await loginPage.login(email, password);

      if (validity.toLowerCase() === 'valid') {
        await loginPage.verifyValidLogin();
      } else {
        await loginPage.verifyInvalidLogin();
      }
    });

  }
});
