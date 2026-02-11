import { test } from '@playwright/test';
import * as XLSX from 'xlsx';
import { LoginPage } from '../pages/LoginPage';

// Load Excel file
const excelPath = 'tests/Parameterize/testdata/data.xlsx';
const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert Excel to JSON
const loginData: any = XLSX.utils.sheet_to_json(worksheet);

test.describe('Login data driven test - Excel', () => {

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
