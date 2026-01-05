import {test , expect , Locator} from "@playwright/test";

test("Dynamic table" , async ({page})=>{
await page.goto("https://practice.expandtesting.com/dynamic-table");
const table : Locator = page.locator("table.table>tbody");

// Step 1 - get the Chrome process
const rows : Locator = table.locator('tr');
const allRows : Locator[] = await rows.all();

const header : Locator = page.locator("table.table>thead>tr")

for(let row of allRows){
     const cols = await row.locator('td').allInnerTexts();
    //  console.log(cols.join('\t'));
}


// Get CPU Load for Chrome
let cpuLoad = '';

for(let row of allRows){
    const col = await row.locator('td').first().innerText();
    // console.log(col);
    if(col == "Chrome"){
        cpuLoad = await row.locator("td", {hasText:'%'}).innerText();
        console.log(cpuLoad);
    }
}

const yellowboxText : string = await page.locator("#chrome-cpu").innerText();
console.log(yellowboxText);
expect(yellowboxText).toContain(cpuLoad);

})