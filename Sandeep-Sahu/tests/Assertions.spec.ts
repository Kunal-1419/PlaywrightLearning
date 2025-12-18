import { test, expect } from '@playwright/test'
test('Assertions', async ({ page }) => {
  // open app URL

  await page.goto('https://demo.nopcommerce.com/register')

  // 1 expect (page).toHaveURL()

  await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

  //2 expect (page).toHaveTitle()

  const title = await page.title();
  console.log(title);

  await expect(page).toHaveTitle(title)

  //3 expect (locator).tobeVisible() Element is visible

  const logo = await page.getByAltText('nopCommerce demo store')
  await expect(logo).toBeVisible();

  //4 expect(locator).toBeEnabled()
  //expect(loacator).toBeDisabled()

  const EnabledInput = await page.locator('#FirstName')
  await expect(EnabledInput).toBeEnabled()


  //5 expect(loacator).toBeChecked()

  const RadioButton = await page.locator('#gender-male');
  await RadioButton.click();
  await expect(RadioButton).toBeChecked()

  const checkboxButton = await page.locator('#NewsLetterSubscriptions_0__IsActive')
  await expect(checkboxButton).toBeChecked();

  const RegisterButton = await page.locator('#register-button')
  await expect(RegisterButton).toHaveAttribute('type', 'submit')

  //    await page.pause();

  await page.locator('#Company').click();

  //Expect(locator).toHaveText()  : Element matches text 
  // expect(locator).toHaveText() Element contains text

 await expect (await page.locator('.page-title h1')).toHaveText('Register')
 await expect (await page.locator('.page-title h1')).toContainText('Reg')

 // expect(locator).toHaveValue(value)
 const EmailBox = await page.getByRole('textbox',{name : 'Email:'})
 await EmailBox.type('sandeep@cloudanalogy.com', { delay: 100 });
 await expect(EmailBox).toHaveValue('sandeep@cloudanalogy.com')
 // Expect(locator).toHaveCount() list of elment given length

 


})