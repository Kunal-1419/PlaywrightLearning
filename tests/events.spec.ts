import { test } from '@playwright/test';

//Event, Listener, Background Jobs, and Watcher



/*Most Common Playwright Events: 
    'load' : Page fully loaded
    'domcontentloaded' : DOM ready
    'popup' : New Tab/Window opened
    'dialog' : Alert/Confirm/Prompt
    'download' : File Download
    'request' : Network request
    'response' : Network response
    'close' : Page closed
    'crash' : Page crashed
*/

/*
Imp Concept:
    In Playwright Test:
        page fixture is created per test
        context fixture is created per test
        browser fixture is shared per worker
        So lifecycle matters.
*/

//Demo 1: Continuous Network Request Listener
        // This will log every request made by the page.
            // When page loads → many requests
            // When reload → again many requests
            // When reload again → again many requests
//page.on() runs every time the event occurs and It does NOT stop automatically
test('Continuous request listener demo', async ({ page }) => {

  // Register continuous listener
  page.on('request', request => {
    console.log('Request URL:', request.url());
  });

  await page.goto('https://playwright.dev/');

  // Trigger more requests
  await page.reload();
  await page.reload();
});



/*Demo 2: Dialog Listener (Multiple Alerts)
    Listener handled both dialogs
    Because it’s continuous
*/
test('Continuous dialog listener', async ({ page }) => {

  page.on('dialog', async dialog => {
    console.log('Dialog message:', dialog.message());
    await dialog.accept();
  });

  await page.setContent(`
    <button onclick="alert('First Alert')">Alert 1</button>
    <button onclick="alert('Second Alert')">Alert 2</button>
  `);

  await page.click('text=Alert 1');
  await page.click('text=Alert 2');
});

/*Demo 4: Using page.once() (One-Time)*/
/* FAIL on second click ❌
Why?
Because:
Listener was removed after first alert
Second alert has no handler
Playwright throws error: Error: dialog was not handled

*/
test('page.once() demo', async ({ page }) => {

  page.once('dialog', async dialog => {
    console.log('ONCE handler:', dialog.message());
    await dialog.accept();
  });

  await page.setContent(`
    <button onclick="alert('Alert 1')">Click 1</button>
    <button onclick="alert('Alert 2')">Click 2</button>
    <button onclick="alert('Alert 3')">Click 3</button>
  `);

  await page.click('text=Click 1');
  await page.click('text=Click 2');
  await page.click('text=Click 3');
});


/*Demo 5: Wait for Popup (Most Common) */
/*
How waitForEvent() Works
Returns a Promise
Resolves once
Automatically stops listening
Cleaner than on() for one-time use
*/
test('waitForEvent - popup demo', async ({ page }) => {

  await page.setContent(`
    <a href="https://example.com" target="_blank">Open Popup</a>
  `);

  const [popup] = await Promise.all([
    page.waitForEvent('popup'),   // Wait for popup
    page.click('text=Open Popup') // Action that triggers popup
  ]);

  await popup.waitForLoadState();

  console.log('Popup URL:', popup.url());
});

/*background job*/


/*
setInterval() (manual polling / background job) : runs a function repeatedly after a fixed time interval. clearInterval(interval);
page.waitForFunction() (Playwright smart polling)
*/


//Demo — setInterval Watcher
/*Scenario:
A success message appears randomly after 3 seconds.
We want to detect it.
*/
test('setInterval watcher demo', async ({ page }) => {

  await page.setContent(`
    <button onclick="setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'success';
      div.innerText = 'Order Placed!';
      document.body.appendChild(div);
    }, 3000)">
      Place Order
    </button>
  `);

  await page.click('text=Place Order');

  const interval = setInterval(async () => {
    const success = page.locator('.success');

    if (await success.isVisible().catch(() => false)) {
      console.log('Success message detected!');
      clearInterval(interval);
    }
  }, 1000);

  await page.waitForTimeout(50000);
});



//Demo: page.waitForFunction() — Smart Polling
/*
waitForFunction() waits until a JavaScript condition becomes true.
It runs inside the browser context, not Node.
Playwright automatically:
    Polls repeatedly
    Stops when condition is true
    Times out safely
*/
test('waitForFunction demo', async ({ page }) => {

  await page.setContent(`
    <button onclick="setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'success';
      div.innerText = 'Order Placed!';
      document.body.appendChild(div);
    }, 3000)">
      Place Order
    </button>
  `);

  await page.click('text=Place Order');

  await page.waitForFunction(() => {
    return document.querySelector('.success') !== null;
  });

  console.log('Success message detected!');
});
