import { test, expect, Locator } from '@playwright/test';

test("Auto Suggest Dropdown", async ({ page }) => {
    await test.step("Navigate to Flipkart", async () => {
        await page.goto("https://www.flipkart.com/");
    })

    await test.step("Locate search bar and enter value(smart)", async () => {
        const Searchbar: Locator = page.locator("//form[@class='lilxh_ header-form-search']//input[@placeholder='Search for Products, Brands and More']");
        // await expect(Searchbar).toBeVisible();
        // await expect(Searchbar).toBeEnabled();
        await Searchbar.fill("Smart");
        await page.waitForTimeout(5000);
    })


    await test.step("Select options and click on Smartphone" , async()=>{
        //Select all options
        const options : Locator = page.locator("ul>li");
        const optionCount = await options.count();
        console.log(`Number of options : ${optionCount}`);
        // console.log("5th option is : " , await options.nth(5).innerText());
        // Print all options
        for(let i = 0 ; i<optionCount;i++){
            console.log(`${i+1} option : ${await options.nth(i).innerText()}`);
        }

        // Click on smartphone option 
         for(let i = 0 ; i<optionCount;i++){
            const text : string = await options.nth(i).innerText();
            if(text === "smartphone"){
                await options.nth(i).click();
                break;
            } 
        }
        await page.waitForTimeout(2000);
    })

    
})