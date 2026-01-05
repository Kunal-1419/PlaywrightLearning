import {test, expect} from '@playwright/test';
test('Single file', async ({page}) =>{
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#singleFileInput').setInputFiles('tests/uploadFiles/pdf-test.pdf')
await page.locator("//button[contains(text(),'Upload Single File')]").click()
await page.waitForTimeout(5000)
})
test.only('Multiple file', async ({page}) => {
await page.goto('https://testautomationpractice.blogspot.com/')
  const input = page.locator('#multipleFilesInput');
await input.setInputFiles(['tests/uploadFiles/pdf-test.pdf',
    'tests/uploadFiles/test.pdf'])
   
 const fileCount = await input.evaluate(
  (i: HTMLInputElement) =>i.files!.length
);

await expect(fileCount).toBe(2);
await page.locator("//button[contains(text(),'Upload Multiple Files')]").click();

await page.waitForTimeout(5000)
})
