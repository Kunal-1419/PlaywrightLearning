import { test, expect } from "@playwright/test"


// Only - To run specifix test 
// Skip - To skip any specific test 
// fail - intentionally fail the test 

test("Test 1", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test.fail("Test 2", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

// Skip based on condition 

test("Test 3", async ({ page, browserName }) => {
    test.skip(browserName === "chromium", " Skip this test");
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

// Fixme - To make the test to be fixed - It will be skipped 
test.fixme("Test 4", async ({ page, browserName }) => {
    
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

// Slow - Triple default timeout 
test("Test 5", async ({ page, browserName }) => {
    test.slow();
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})