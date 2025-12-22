import { test,expect,Locator} from "@playwright/test"

test("Static table" , async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate table

    const table : Locator = page.locator("table[name='BookTable'] > tbody");
    await expect(table).toBeVisible();

    // Count rows 
    const rows : Locator = table.locator('tr');
    await expect(rows).toHaveCount(7);

    const rCount : Number = await rows.count();
    expect(rCount).toBe(7);

    // Count column 
    const columm : Locator = rows.locator('th');
    await expect(columm).toHaveCount(4);

    const cCount : Number = await columm.count();
    expect(cCount).toBe(4);

    // Print 2nd row data
    const secondRow : Locator = rows.nth(2).locator('td');
    const secRowText : string[] = await secondRow.allInnerTexts();
    // console.log(secRowText);
    for(let text of secRowText){
        console.log(text);
    }

    // Print all rows data
    const allRows :Locator[] = await rows.all();
    for(let row of allRows.slice(1)){
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }

})
