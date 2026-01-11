import {test} from '@playwright/test';
test.describe.configure({mode : 'parallel'})
test('Test 1',async ({page})=> {
    console.log("I am First test")
})
test('Test 2',async ({page})=> {
    console.log("I am Second test")
})
test('Test 3',async ({page})=> {
    console.log("I am Third test")
})
test('Test 4',async ({page})=> {
    console.log("I am Fourth test")
})
test('Test 5',async ({page})=> {
    console.log("I am Fifth test")
})