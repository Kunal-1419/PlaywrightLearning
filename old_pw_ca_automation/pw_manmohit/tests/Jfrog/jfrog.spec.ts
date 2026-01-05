import {SoftAssert,DataGenerator} from "pw_ca_playwright_utils"
import {test} from "@playwright/test"

test('soft assertions example', async ({ page }) => {
  const softAssert = new SoftAssert(page);
  const randomNum = DataGenerator.randomInt(1,10);
  console.log(randomNum);

  await page.goto('https://example.com');


  // Soft assertions
  await softAssert.toBe(1 + 1, 2, '1+1 should equal 2');
  await softAssert.toBeTruthy(true, 'This should be truthy'); // replace true with false to fail it

  // You can do many checks without stopping
  await softAssert.toBe(2 + 2, 5, '2+2 should equal 5'); // replace 4 with some other number to fail it

//   // At the end, assert all failures
//   softAssert.assertAll();
});
