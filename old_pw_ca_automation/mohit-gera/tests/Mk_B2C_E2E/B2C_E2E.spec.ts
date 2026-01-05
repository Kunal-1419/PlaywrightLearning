import { test, expect, Locator } from "@playwright/test"

test("B2C E2E Flow Left-Aligned Menu", async ({ page }) => {

    await test.step("Navigate to B2C US UAT Site", async () => {
        await page.goto("https://uat-na04.shop.marykay.com/");
    })

    await test.step("Accept Cookies", async () => {
        const continueToSite: Locator = page.getByRole('button', { name: /Continue To Site/i });
    await continueToSite.waitFor({ state: 'visible' }); // wait until actually visible
    await continueToSite.waitFor({ state: 'attached' }); // ensure attached to DOM
    await continueToSite.click();
    })

    await test.step("Navigate to Random Left-Aligned PLP Page", async () => {

        function randomIndex(max: number): number {
            return Math.floor(Math.random() * max);
        }

        // STEP 1 — Target left-aligned UL explicitly
        const leftUL = page.locator("//div[@class='menu-group']//ul[@role='menu']");
        await expect(leftUL).toBeVisible();

        const L1 = leftUL.locator('li');
        const L1Count = await L1.count();
        if (L1Count === 0) throw new Error('No L1 items found in left-aligned menu.');

        const L1Idx = randomIndex(L1Count);
        const L1Item = L1.nth(L1Idx);
        const L1Link = L1Item.locator('a');

        await expect(L1Link).toBeVisible();
        await L1Link.click();
        await page.waitForTimeout(300);

        // STEP 2 — Check if submenu exists
        const L2 = L1Item.locator('ul > li');
        const L2Count = await L2.count();

        if (L2Count === 0) {
            console.log('L1 has NO submenu. Clicked final PLP.');
            return;
        }

        const L2Idx = randomIndex(L2Count);
        const L2Item = L2.nth(L2Idx);
        const L2Link = L2Item.locator('a');

        await expect(L2Link).toBeVisible();
        await L2Link.click();
        await page.waitForTimeout(300);

        // STEP 3 — Check if L3 exists
        const L3 = L2Item.locator('ul > li');
        const L3Count = await L3.count();

        if (L3Count === 0) {
            console.log('L2 has NO submenu. Clicked final PLP.');
            return;
        }

        const L3Idx = randomIndex(L3Count);
        const L3Item = L3.nth(L3Idx);
        const L3Link = L3Item.locator('a');

        await expect(L3Link).toBeVisible();
        await L3Link.click();
        console.log('Clicked L3 (final).');
    });

})
