import {test, expect} from '@playwright/test';
/* test 1- sanity
test 2- sanity, regression
test3- regression */
//! by using tag we can execute that particular test
//* (?=.*@sanity)(?=.*@regression)
//? run the test either sanity or regression


/* test.only('@sanity @regression test1', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
}) */

    test.only('test1', {tag :'@sanity'}, async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
    console.log("I am sanity one")
})

   test.only('test2', {tag :'@regression'}, async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
    console.log('I am regression one')
})

   test.only('test3', {tag :['@sanity', '@regression']}, async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const title = await page.title();
    await expect(page).toHaveTitle(title);
    console.log('I am both sanity and regression')
})