import { test, expect, Locator } from "@playwright/test";

test("Comparing Methods", async ({ page }) => {
    // Navigate to Demo web shop 
    await page.goto("https://demowebshop.tricentis.com/");

    const Products: Locator = page.locator('.product-title');
    const count = await Products.count();

    // 1-> Test Content vs inner Text 

    console.log("Using InnerText")
    for (let i = 0; i < count; i++) {
        const name: string = await Products.nth(i).innerText();
        console.log(name);
    }

    console.log("Using textcontent")
    for (let i = 0; i < count; i++) {
        const name: null | string = await Products.nth(i).textContent();
        //   console.log(name);
        //   use trim to remove extra space in Text content 

        console.log(name?.trim());
    }

    // 2-> All inner text vs all Text content 
    
    // All innert text 
    console.log("All Inner text");
    const allProductsinnerText : String[] = await Products.allInnerTexts();
    console.log(allProductsinnerText);

    // all text content - Without trim 
    console.log("All text Content");
    const allProductsTextContent : String[] = await Products.allTextContents();
    console.log(allProductsTextContent);

    // all text content - with trim 
    console.log("All text Content Trim");
    const allProductsTextContentTrim : String[] = await Products.allTextContents();
    const textContentTrim : String[] = await allProductsTextContentTrim.map(text=> text.trim());
    console.log(textContentTrim);

    // 3-> All() - returna an array of locators
    // Need to convert it into an array so that we can use for of loop 
    console.log("using All() to store locators in an array");
    const producLocator : Locator[] = await Products.all();
    for(let productloc of producLocator){
        console.log(await productloc.innerText());
    }
})
