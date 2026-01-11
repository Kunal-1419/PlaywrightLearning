import { Page } from '@playwright/test';
import { AgreementsLoginPage } from '../pages/agreements/AgreementsLoginPage';

export async function loginToAgreements(
  page: Page,
  username: string,
  password: string
) {
  const loginPage = new AgreementsLoginPage(page);
  await loginPage.open();
  await loginPage.verifyPageLoaded();
  //await loginPage.login(username, password);
}
