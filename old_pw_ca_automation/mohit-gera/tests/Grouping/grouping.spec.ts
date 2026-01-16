import {test} from "@playwright/test"

test.describe("Group1",async()=>{
test("Test1" , async()=>{
    console.log("Test 1");
})

test("test 2" , async()=>{
    console.log("Test 2");
})
})


test.describe("Group2",async()=>{
    test("Test 3" , async()=>{
    console.log("Test 3");
})

test.describe("Test 4" , async()=>{
    console.log("Test 4");
})
})
