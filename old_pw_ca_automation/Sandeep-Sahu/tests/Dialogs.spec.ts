import { test, expect } from '@playwright/test';

test('Alet with ok', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })

    await page.locator('#alertBtn').click();
    await page.waitForTimeout(5000);

})

test('Confirmation Dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dailog => {
        expect(dailog.type()).toContain('confirm');
        expect(dailog.message()).toContain('Press a button!')
        await dailog.dismiss();
    })
    await page.locator("//button[@id='confirmBtn']").click()
    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!')

})

test('prompt dialog', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    let input = 'sandeep'

    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toBe('Harry Potter');
        await dialog.accept(input);

    });

    await page.locator('#promptBtn').click();

    await expect(await page.locator('#demo')).toContainText(`Hello ${input}! How are you today?`)
    await page.waitForTimeout(5000);
});

// test('handle beforeunload dialog on page close', async ({ page }) => {
//   await page.goto('https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_onbeforeunload');
//   const frame1 = await  page.frame('iframeResult')
//   await page.locator("//a[@href='https://example.com']").click()
//   await page.waitForTimeout(5000);
// // --question to ask with ankit sir

// });



