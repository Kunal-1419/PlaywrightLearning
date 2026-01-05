import { test, expect } from '@playwright/test'
test.skip('Mouse opearation', async ({ page }) => {

    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('You selected a context menu')
        await dialog.accept()
    })

    await page.goto('https://dotesthere.com/')
    await page.locator('#column-a').dragTo(page.locator('#column-b'))

    await expect(page.locator('#drag-status'))
        .toHaveText(/Swap successful/i);
    await page.locator('#hot-spot').click({ button: 'right' })
    await page.waitForTimeout(5000);
})

test.skip('Double click', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator("//button[contains(text(),'Copy Text')]").dblclick();
    await expect(page.locator('#field2'))
        .toHaveValue('Hello World!');
    await page.waitForTimeout(5000)

})

test.skip('Drag and Drop', async ({ page }) => {
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
    const frame = await page.frame({ url: 'https://www.globalsqa.com/demoSite/practice/droppable/photo-manager.html' })
    const source = await frame!.$$("//li[@class='ui-widget-content ui-corner-tr ui-draggable ui-draggable-handle']")
    const target = await frame?.locator('#trash')
    console.log("Length is  " + source.length)
    for (const i of source) {
        await i.hover();
        await page.mouse.down();
        await target?.hover();
        await page.mouse.up();
        await page.waitForTimeout(2000);
    }

})

test('Keyboard Operation', async ({ page }) => {
    await page.goto('https://gotranscript.com/text-compare');
    const textbox1 = await page.getByRole('textbox', { name: 'Paste one version of the text here.' })
    await textbox1.type('Hello my Scirpt Runner', { delay: 90 })
    await textbox1.press('Control+A')
    await textbox1.press('Control+C')
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V')
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    await page.locator('#recaptcha').click()
    await page.waitForTimeout(2000);
})