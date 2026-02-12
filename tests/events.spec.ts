
/*
Events are actions or changes that happen in the browser 
Like : 
a page loading, 
a popup opening, 
a request being sent, etc.

You can listen, wait, or react to these events.

*/

/* Three main way to handel events:
    page.on()  :- Continuous listener (runs every time event happens)
    page.once() :- Runs only one time
    page.waitForEvent() :- Promise-based, waits for event once
*/

/*page.on() : Run every times the event is triggered. */


/*page.once() : Runs only the first time the event happens. */

/*page.waitForEvent() : Wait until the event occurs. */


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


/*Imp Concept:
    In Playwright Test:
        page fixture is created per test
        context fixture is created per test
        browser fixture is shared per worker
        So lifecycle matters.

    If you register listener in beforeAll : then it will listen during entire test suite for that worker
    if you register listener in beforeEach : then run before every test 
    If you register listener inside test : then it works only during that test

*/


import { test } from '@playwright/test';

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

/*Demo 3: Popup Listener (Multiple Popups) 
    Listener runs for both popups automatically.
*/

test('Continuous popup listener', async ({ page }) => {

  page.on('popup', async popup => {
    console.log('New popup opened');
    await popup.waitForLoadState();
    console.log('Popup URL:', popup.url());
  });

  await page.setContent(`
    <a href="https://playwright.dev" target="_blank">Open Popup 1</a>
    <a href="https://playwright.dev" target="_blank">Open Popup 2</a>
  `);

  await page.click('text=Open Popup 1');
  await page.click('text=Open Popup 2');
});

/*
Important Behavior
It keeps listening until:
Page is closed
Or you remove listener manually

How to stop : // Later remove it
page.off('request', handler);

*/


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
/*Demo 6: Wait for Dialog*/

test('waitForEvent - dialog demo', async ({ page }) => {

  await page.setContent(`
    <button onclick="alert('Hello!')">Click Me</button>
  `);

  const dialogPromise = page.waitForEvent('dialog');

  await page.click('text=Click Me');

  const dialog = await dialogPromise;

  console.log('Dialog message:', dialog.message());
  await dialog.accept();
});

/*
Imagine:
on() → CCTV camera recording everything 📹
once() → Take 1 photo 📸
waitForEvent() → Stand and wait until something happens 🚪
*/


/*
What is an Event?
    An event is something that happens in the browser.
Examples:
Page loaded
Button clicked
Popup opened
Dialog appeared
Network request sent
File downloaded
👉 These are events.

🔥 What is a Listener?
    A listener is a function that waits for an event and runs when it happens.
👉 Event happens
👉 Listener reacts

page.on('eventName', handlerFunction);
    'eventName' → the event
    handlerFunction → the listener
*/



/*--------------------------------------------*/
/*background job*/

/*
setInterval() (manual polling / background job) : runs a function repeatedly after a fixed time interval.
page.waitForFunction() (Playwright smart polling)
*/

/*
setInterval() : 
 Ex:
 const interval = setInterval(() => {
    console.log('Running every 1 second');
    }, 1000);
To Stop:
    clearInterval(interval);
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

  await page.waitForTimeout(5000);
});
/*
What is happening?
    Every 1 second → check if .success exists
    If yes → log message
    Stop interval

Problems with setInterval
❌ Keeps running unless manually stopped
❌ Risk of memory leak
❌ Can continue after page closes
❌ Not elegant
❌ Hard to debug
*/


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
/*What happens internally?
Playwright:
    Runs your function in browser
    If returns false → retry
    If returns true → resolve
    If timeout → fail
*/
