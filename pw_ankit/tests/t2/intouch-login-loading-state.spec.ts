import { test, expect } from '@playwright/test';

test('Verify MaryKay Intouch login page loads correctly with all loading states', async ({ page }) => {

  // ----------------------------
  // 1️⃣ COMMIT STATE
  // ----------------------------
  await test.step('Navigate to login page (commit state)', async () => {
    await page.goto('https://qa.mk.marykayintouch.de/s/login/?language=de', {
      waitUntil: 'commit'
    });

    // Verification: navigation request started
    expect(page.url()).toContain('login');
  });


  // ----------------------------
  // 2️⃣ DOMCONTENTLOADED STATE
  // ----------------------------
  await test.step('Wait for DOMContentLoaded state + verify DOM is ready', async () => {
    await page.waitForLoadState('domcontentloaded');

    // Verification: Check an element from DOM is present (Login field)
    const domReadyElement = page.locator("//div[contains(@class, 'automation-CMT_Login-login-button')]");
    await expect(domReadyElement).toBeVisible();
  });


  // ----------------------------
  // 3️⃣ LOAD STATE
  // ----------------------------
  await test.step('Wait for full load state + verify images/script loaded', async () => {
    await page.waitForLoadState('load');

    // Verification: Check if logo image is loaded
    const logo = page.locator('img');
    await expect(logo).toBeVisible();
  });


  // ----------------------------
  // 4️⃣ NETWORKIDLE STATE
  // ----------------------------
  await test.step('Wait for network to become idle + verify page is stable', async () => {
    await page.waitForLoadState('networkidle');

    // Verification: No loading spinners or loaders on page
    const loader = page.locator('.loading, .spinner, .progress');
    await expect(loader).toHaveCount(0);
  });


  // ----------------------------
  // 🔍 FINAL VERIFICATIONS
  // ----------------------------
  await test.step('Verify URL is correct', async () => {
    await expect(page).toHaveURL(/.*\/s\/login/);
  });

  await test.step('Verify the page title', async () => {
    await expect(page).toHaveTitle(/Mary Kay InTouch \| Deutschland/);
  });

});


/*

Four Loading States in Playwright
----------------------------------
commit → domcontentloaded → load → networkidle

## Navigation started
This is the moment the browser starts loading the new page.
Example:
You clicked a link → browser sends request → commit happens.
✔ Fastest state
✔ Used rarely

## domcontentloaded — HTML is ready
HTML is fully loaded and parsed.
❌ Images not guaranteed
❌ CSS might still load
But DOM is ready → you can interact with elements.

## load — Page fully loaded
Everything is loaded:
✔ HTML
✔ CSS
✔ images
✔ scripts
✔ fonts
Equivalent to: window.onload

## networkidle — Page is fully stable
This means:
✔ No API calls
✔ No network requests
✔ No background loading
This is the final and most stable state.


## When you open Amazon:
commit → browser starts loading
domcontentloaded → page structure appears
load → images, CSS loaded
networkidle → all API calls finished, page is stable


*/



test('Navigation methods and events demo', async ({ page }) => {

  // -------------------------------
  // Listen for navigation events
  // -------------------------------
  page.on('framenavigated', frame => {
    console.log('Frame navigated to:', frame.url());
  });

  page.on('domcontentloaded', () => {
    console.log('DOM content loaded for:', page.url());
  });

  page.on('load', () => {
    console.log('Page fully loaded:', page.url());
  });

  // -------------------------------
  // 1️⃣ Navigate to the first page
  // -------------------------------
  console.log('Navigating to first page...');
  await page.goto('https://example.com', { waitUntil: 'load' });
  expect(page.url()).toBe('https://example.com/');

  // -------------------------------
  // 2️⃣ Navigate to a second page
  // Using a placeholder URL for demonstration
  // -------------------------------
  console.log('Navigating to second page...');
  await page.goto('https://example.com/about', { waitUntil: 'domcontentloaded' });
  console.log('Current URL after goto:', page.url());

  // -------------------------------
  // 3️⃣ Go back to the first page
  // -------------------------------
  console.log('Going back...');
  const backResponse = await page.goBack({ waitUntil: 'load' });
  console.log('Back navigation response status:', backResponse?.status());
  console.log('Current URL after back:', page.url());

  // -------------------------------
  // 4️⃣ Go forward to the second page
  // -------------------------------
  console.log('Going forward...');
  const forwardResponse = await page.goForward({ waitUntil: 'load' });
  console.log('Forward navigation response status:', forwardResponse?.status());
  console.log('Current URL after forward:', page.url());

  // -------------------------------
  // 5️⃣ Reload the current page
  // -------------------------------
  console.log('Reloading the page...');
  const reloadResponse = await page.reload({ waitUntil: 'load' });
  console.log('Reload response status:', reloadResponse?.status());
  console.log('Current URL after reload:', page.url());

  // -------------------------------
  // 6️⃣ Navigate to an invalid page to see failed navigation handling
  // -------------------------------
  try {
    console.log('Navigating to invalid page...');
    await page.goto('https://example.com/invalid-page', { waitUntil: 'load', timeout: 5000 });
  } catch (err) {
    console.log('Navigation failed:', (err as Error).message);
  }

});