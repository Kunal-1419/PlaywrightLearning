import{test, expect} from '@playwright/test';
test('DemoWebShop', async ({page})=>{

// Open the URL 
 await page.goto('https://demowebshop.tricentis.com/');
 const PageURl = await page.url();
 const PageTitle = await page.title();
 console.log(`Page URL : ${PageURl} and Page Title : ${PageTitle} `)
 await expect(page).toHaveURL(PageURl)
 await expect(page).toHaveTitle(PageTitle)
 await page.locator('.ico-register').click();
 await page.locator('#gender-male').click();

 function RandomText() : string {
  const wholeAlpha = 'abcdefghijklmnopqrstuvwxyz';
  const lengthText = Math.floor(Math.random()*7)+2;
  let  result = " ";
  for (let i  = 0 ; i < lengthText ; i++){
    result = result + wholeAlpha.charAt(Math.floor(Math.random()*wholeAlpha.length))
  }
  console.log(result)
  return result;
 }
await page.locator('#FirstName').fill(RandomText());
await page.locator('#LastName').fill(RandomText())
const RandomEmail = "cloudanalogy"+(Math.floor(Math.random()*10000))+"@gmail.com"
console.log(RandomEmail)
await page.getByRole('textbox', { name: 'Email:' }).fill(RandomEmail)
await page.locator("//input[@name='Password']").fill('123456')
await page.locator("//input[@name='ConfirmPassword']").fill('123456')
await page.locator('#register-button').click();
await page.waitForSelector(`//a[contains(text(),'${RandomEmail}')]`)
await page.locator('.ico-logout').click();
await page.locator('.ico-login').click();
await page.getByRole('textbox',{name : 'Email:'}).type(RandomEmail,{delay : 150})
await page.getByRole('textbox',{name : 'Password:'}).type('123456',{delay : 150})
await page.locator('.button-1.login-button').click();
await page.waitForTimeout(6000);
})
