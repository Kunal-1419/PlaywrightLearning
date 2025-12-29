import { test, expect } from '@playwright/test';

async function selectProduct(rows: any, page: any, name: string) {
    const matchedRow = rows.filter({
        has: page.locator('td'),
        hasText: name,

    })
    console.log(matchedRow)
    const checkbox = matchedRow.locator('input');

    if (await checkbox.isChecked()) {
        await checkbox.uncheck();
    } else {
        await checkbox.check();
    }
}


test('WebTable', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table = await page.locator('#productTable')

    const column = await table.locator('thead tr th')
    console.log(await column.count())

    const row = await table.locator('tbody tr')
    console.log(await row.count())

    await expect(await column.count()).toBe(4)
    await expect(await row.count()).toBe(5)

    const productarr: string[] = [
        'Smartphone',
        'Laptop',
        'Tablet',
        'Smartwatch',
        'Wireless Earbuds'
    ]

    let randomProduct = ''
    let randomNumber = 0;

    function RanProduct(): string {
        randomNumber = Math.floor(Math.random() * productarr.length);
        randomProduct = productarr[randomNumber]
        console.log(randomProduct)
        return randomProduct;
    }

    const matchedRow = row.filter({
        has: page.locator('td'),
        hasText: RanProduct(),

    })

    await matchedRow.locator('input').check()
    await page.waitForTimeout(2000);

    await selectProduct(row, page, 'Smartphone')
    await selectProduct(row, page, 'Laptop')
    await selectProduct(row, page, 'Tablet')
    await selectProduct(row, page, 'Smartwatch')
    await selectProduct(row, page, 'Wireless Earbuds')

    const pageination = await page.locator('#pagination li a')
    console.log(await pageination.count())
    for (let p = 0; p < await pageination.count(); p++) {
        if (p > 0) {
            await pageination.nth(p).click();
        }
        for (let i = 0; i < await row.count(); i++) {
            const currentrow = row.nth(i)
            const currentcol = currentrow.locator('td')
            for (let j = 0; j < await column.count() - 1; j++) {
                console.log(await currentcol.nth(j).textContent());
            }
        }
    }
    await page.waitForTimeout(5000);
})


