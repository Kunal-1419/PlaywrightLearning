/*

1) page.getByAltText() to locate an element, usually image, by its text alternative.
2) page.getByText() to locate by text content.(Non interactive elements)
3) page.getByRole() to locate by explicit and implicit accessibility attributes.
4) page.getByLabel() to locate a form control by associated label's text.
5) page.getByPlaceholder() to locate an input by placeholder.

6) page.getByTitle() to locate an element by its title attribute.
7) page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

*/

import {test, expect,Locator} from "@playwright/test"

test("Verify Playwright Locators",async ({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    // 1. page.getByAltText() - identifies images (and similar elements) based on the alt attribute.

    const logo:Locator= page.getByAltText("nopCommerce demo store")
    await expect(logo).toBeVisible();


  // 2. page.getByText() - Find an element by the text it contains. You can match by a substring, exact string, or a regular expression
  
 
    const text:Locator=page.getByText("Welcome to our store");
    await expect(text).toBeVisible();
 
    //await expect(page.getByText("Welcome to our store")).toBeVisible();   // full string/full text


   // 3. page.getByRole() - Locating by Role   ( role is not an attribute)

//   await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");

//    await page.getByRole("link",{name:'Register'}).click();
//    await expect(page.getByRole("heading",{name:'Register'})).toBeVisible(); 
     
//    //Throws error since Text matching with 3 elements. We cant perform any action.
//    //await expect(page.getByText('Register')).toBeVisible(); //  Error: strict mode violation


//  // 4. page.getByLabel() - Locate form control by label's text

//   //page.getByLabel('First name:').type("John");  // type is deprecated
//   await page.getByLabel('First name:').fill("John");  
//   await page.getByLabel('Last name:').fill("Kenedy");
//   await page.getByLabel('Email:').fill("abc@gmail.com");
   

  
  // 5. page.getByPlaceholder() - Finds element with a given placeholder text.

  await page.getByPlaceholder("Search store").fill('Apple MacBook Pro');

// 6. page.getByTitle() to locate an element by its title attribute.

//await page.goto("")
// await page.goto("");

//     //const link:Locator=page.getByTitle("Home page link")
//     //expect(link).toHaveText("Home");

//     await expect(page.getByTitle("Home page link")).toHaveText("Home");
//     await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML");



// 7. page.getByTestId() : Locate an element based on its data-testid attribute (other attributes can be configured)
 
//   await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
//   await expect(page.getByTestId("profile-name")).toHaveText("John Doe");

})