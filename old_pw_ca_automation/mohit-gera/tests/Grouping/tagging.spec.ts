import { test, expect } from "@playwright/test"
// npx playwright test tests/Grouping/annotations.spec.ts --grep "sanity"  - Run all sanity
// npx playwright test tests/Grouping/annotations.spec.ts --grep "(?=.*@sanity)(?=.*@regression)" - Run having sanity and reg
// npx playwright test tests/Grouping/annotations.spec.ts --grep "@sanity | @regression" - either sanity or regression
// npx playwright test tests/Grouping/annotations.spec.ts --grep "@sanity" --grep-invert "@regression"


test("Test 5",{ tag:'@sanity'} , async ({ page, browserName }) => {
    
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test("Test 8",{ tag:["@sanity" , "@regression"]} , async ({ page, browserName }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})