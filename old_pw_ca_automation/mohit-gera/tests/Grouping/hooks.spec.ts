import { test } from "@playwright/test"

test.beforeEach("Before Each",async()=>{
    console.log("Before Each");
})

test.afterEach("after Each",async()=>{
    console.log("After Each");
})

test.beforeAll("Before All",async()=>{
    console.log("Before All");
})

test.afterAll("after All",async()=>{
    console.log("After All");
})



test("Test1", async () => {
    console.log("Test 1");
})

test("test 2", async () => {
    console.log("Test 2");
})


test("Test 3", async () => {
    console.log("Test 3");
})

test("Test 4", async () => {
    console.log("Test 4");
})

