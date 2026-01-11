import {test, expect} from '@playwright/test';

test.describe('Group1', async () =>{
 test('Test one', async ({page}) => {
    console.log("this is test 1.....")
})
test('Test second', async ({page}) => {
    console.log("this is test 2.....")
})
})

test.describe('Group 2', async () => {
test('Test third', async ({page}) => {
    console.log("this is test 3.....")
})
test('Test fourth', async ({page}) => {
    console.log("this is test 4.....")
})
test('Test fifth', async ({page}) => {
    console.log("this is test 5.....")
})
})

