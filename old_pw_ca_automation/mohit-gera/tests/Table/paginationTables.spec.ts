import { test, expect, Locator } from "@playwright/test"

test("Print Pagination Tables", async ({ page }) => {
    test.setTimeout(120000);
    await page.goto("https://datatables.net/");

    let hasmorepages = true;

    while (hasmorepages) {
        let rows: Locator[] = await page.locator('table#example>tbody>tr').all();
        for (let row of rows) {
            console.log(await row.innerText());
        }
await page.waitForTimeout(5000);
        const nextButton: Locator = page.locator('button.dt-paging-button.next');

        if (await nextButton.isEnabled()) {
            await nextButton.click();
        } else {
            console.log('Next button disabled – last page reached');
            hasmorepages = false; 
        }

    }
})


test("Filter and compare rows" , async({page})=>{
    test.setTimeout(120000);
    await page.goto("https://datatables.net/");
        let Filter : Locator = page.locator('select.dt-input');
        await Filter.selectOption({value : '25'});
        
        let rows = page.locator('table#example>tbody>tr');
        let rowsCount : number = await rows.count();
        expect(rows).toHaveCount(25);
    }
)

test.only("Search from table" , async({page})=>{

    await page.goto("https://datatables.net/");
        let searchBox :Locator = page.locator('input#dt-search-0');
        await searchBox.fill('paulsss');
        let matchfound = false;
        let rows: Locator[] = await page.locator('table#example>tbody>tr').all();
        if(rows.length>0){
            for(let row of rows){
                let text = await row.innerText();
                if(text.includes('Paul')){
                    console.log("Found");
                    matchfound=true;
                    break;
                }
                expect(matchfound).toBeTruthy();
            }
        }else {
            console.log("No record Found");
        }
        
    }
)