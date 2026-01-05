import { test, expect } from '@playwright/test';

test('Auto Suggestion', async ({ page }) => {
    await page.goto('https://www.redbus.in/');

    const Cityarr: string[] = [
        'Delhi',
        'Gurgaon',
        'Noida',
        'Faridabad',
        'Ghaziabad',
        'Jaipur',
        'Chandigarh',
        'Dehradun',
        'Agra',
        'Meerut'
    ];
    let randomCity = '';
    let randomNumber = 0;

    function RandomCity(): string {
        randomNumber = Math.floor(Math.random() * Cityarr.length);
        randomCity = Cityarr[randomNumber];
        console.log("Random Number is : "+randomNumber + " Random city is : " + randomCity)
        return randomCity;
    }

    await page.locator('#srcinput').fill(RandomCity());


    await page.waitForSelector("(//div[contains(@class,'listHeader')])");

    await expect(
        page.locator("(//div[contains(@class,'listHeader')])[1]")
    ).toContainText(randomCity);


    const variable = await page.$$("(//div[contains(@class,'listHeader')])");

    // console.log(variable.length);

    for (let i = 0; i < variable.length; i++) {
        const value = await variable[i].textContent();
        console.log(value);

        if (value?.includes(randomCity)) {
            await variable[i].click({ delay: 100 });
            break;
        }
    }
    await page.waitForTimeout(2000);
    // removing the city which has been selected for first becuase same city bus can not find like (From : delhi to: delhi) 
    Cityarr.splice(randomNumber, 1)
    console.log("No of cities left now "+Cityarr)


    await page.locator('#destinput').fill(RandomCity())

    await page.waitForSelector("(//div[contains(@class,'listHeader')])");

    await expect(
        page.locator("(//div[contains(@class,'listHeader')])[1]")
    ).toContainText(randomCity);

    const variable1 = await page.$$("(//div[contains(@class,'listHeader')])");

    // console.log(variable1.length);

    for (let i = 0; i < variable1.length; i++) {
        const value = await variable1[i].textContent();
        console.log(value);

        if (value?.includes(randomCity)) {
            await variable1[i].click({ delay: 100 });
            break;
        }
    }


    await page.locator('.primaryButton___3262c2.searchButtonWrapper___567011 ').click()
    await page.waitForTimeout(5000);
    const BusesFoundMessage = await page.locator("//div[@class='sortWrapper__ind-search-styles-module-scss-7eIoC ']/div[@class='busesFoundText__ind-search-styles-module-scss-PHVGD']")
    console.log("Total number of busses Found are : "+await BusesFoundMessage.textContent())
    await expect.soft(BusesFoundMessage).toBeVisible();


});
