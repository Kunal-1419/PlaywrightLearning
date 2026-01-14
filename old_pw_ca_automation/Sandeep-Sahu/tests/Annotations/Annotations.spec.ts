import {test, expect} from '@playwright/test'
//! only   -- Executes only that particular test
//! skip   -- Skips that particular test
//! fail   -- Intentionally fails the test
//! fixme  -- Does not execute the test marked with `fixme` (test still not completed)
 //! slow   -- Triples the default timeout (default is 30 seconds, so it becomes 90 seconds)




/* test.only('test1', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
}) */

test('test1', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
})
test.skip('test2', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
})
test('test3', async ({page,browserName}) => {
    test.skip(browserName=='chromium', 'This test will skiped if broswer equals to chromium')
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
})

/* test.fail('test4',async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
} ) */

test.fixme('test5',async ({page})=> {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
})

test('test6',async ({page})=> {
    test.slow() //* triple the default timeout (default 30 sec so it will make it 90 sec)
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
})