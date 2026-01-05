import {test,expect} from '@playwright/test';

test('Builtin Locator', async ({page}) =>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

   const logo =  await page.getByAltText('company-branding');
   await expect(logo).toBeVisible();
   

   const usernameInput = await page.locator("(//p[@class='oxd-text oxd-text--p'])[1]").innerText();
   const PasswordInput = await page.locator("(//p[@class='oxd-text oxd-text--p'])[2]").innerText();
   console.log(usernameInput+" "+PasswordInput);
   const uI =  usernameInput.split(":")[1].trim();
   const pI = PasswordInput.split(":")[1].trim();
   const username =  await page.getByPlaceholder('Username').fill(uI)
   const password =  await page.getByPlaceholder('Password').fill(pI)
   await page.getByRole('button', { name: 'Login' }).click();
   await page.waitForTimeout(8000);
   const dashBoardUser = await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
   await expect ( page.getByText(dashBoardUser!)).toBeVisible();
})