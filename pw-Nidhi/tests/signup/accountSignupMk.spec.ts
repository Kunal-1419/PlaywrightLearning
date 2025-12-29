import{test,expect} from '@playwright/test';
 
test('verify the url of Page', async ({ page }) => {
 
  await page.goto('https://uat-na04.shop.marykay.com');
  await expect(page).toHaveURL('https://uat-na04.shop.marykay.com/');
 
  await page.locator('.icon.svg-mk-icons-personal-my-info-dims').click();
 
  await page.waitForURL('**/login');
  await expect(page).toHaveURL('https://uat-na04.shop.marykay.com/en/login');
 
  await page.locator('#register-tab').click();
 
 
  // create account form locating using input tag and name attribute
  
 
  await page.locator('input[name="dwfrm_profile_customer_firstname"]').fill('Nidhi');
  await page.locator('input[name="dwfrm_profile_customer_lastname"]').fill('Dang');
  await page.locator('input[name="dwfrm_profile_customer_email"]').fill('testn1@yopmail.com');
  await page.locator('input[name="dwfrm_profile_customer_emailconfirm"]').fill('testn1@yopmail.com');
  await page.locator('input[name="dwfrm_profile_login_password"]').fill('Test@123');
  await page.locator('input[name="dwfrm_profile_login_passwordconfirm"]').fill('Test@123');
 
  // Submit button using role
  await page.getByRole('button', { name: 'Create Account' }).click();
 
});