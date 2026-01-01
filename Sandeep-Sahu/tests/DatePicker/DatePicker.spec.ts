import { test } from '@playwright/test';

test('Date Picker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const targetYear = 2021;
  const targetMonth = "December";
  const targetDay = 21;
;

const months = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];
  await page.locator('#datepicker').click();

  let pickerYear = Number(
    await page.locator('.ui-datepicker-year').textContent()
  );
 

  while (pickerYear != targetYear) {
    if(pickerYear > targetYear){
        await page.locator('.ui-datepicker-prev').click();
    }else {
         await page.locator('.ui-datepicker-next').click();
    }
    pickerYear = Number(
      await page.locator('.ui-datepicker-year').textContent()
    );


    console.log('Current year:', pickerYear);
  }

  let pickerMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim();

  while (pickerMonth !== targetMonth) {
    const currentIndex = months.indexOf(pickerMonth!);
    const targetIndex = months.indexOf(targetMonth);
    if (currentIndex > targetIndex){
         await page.locator('.ui-datepicker-prev').click();
    }else {
          await page.locator('.ui-datepicker-next').click();
    }
    pickerMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim();
    console.log("Current Month is : "+pickerMonth)
  }

  const date = await page.$$("//a[@class='ui-state-default']");
  console.log("Number of days in current month : "+date.length);
  for (const i of date){
    const value = Number (await i.textContent());
    console.log("Current Day is : "+value);
    if(value === (targetDay)){
        await i.click();
        break
    }
  }

await page.waitForTimeout(3000);
// Now without loop 
await page.locator('#datepicker').click();
await page.keyboard.press('Control+A');
await page.keyboard.press('Backspace');
await page.locator('#datepicker').click();
await page.locator(`//a[normalize-space()='${targetDay}']`).click();
await page.waitForTimeout(3000)

});
