import { test, expect } from '@playwright/test'

test.skip('iframes', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')

    const allframes = await page.frames();
    console.log(allframes.length)

    // 1) Using Name or URL
    const frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' })
    await frame1?.fill("[name='mytext1']", 'Sandeep')
    await page.waitForTimeout(5000);
})

test.skip('iframes by locators', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')

    const allframes = await page.frames();
    console.log(allframes.length)

    // 1) Using Name or URL
    const frame1 = await page.frameLocator("//frame[@src='frame_1.html']").locator("//input[@name='mytext1']")
    frame1.fill('Sandeep');
    await page.waitForTimeout(5000);
})

test('Nested iframe', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' })

    if (!frame1) {
        throw new Error('Frame not found')
    }
    await frame1?.fill("[name='mytext3']", 'Sandeep')
    const NestedFrame = await frame1.childFrames()
    console.log(NestedFrame + "  " + NestedFrame.length)
    const childFrame = NestedFrame[0];
    if (!childFrame) {
        throw new Error('Child frame is not founed')
    }

    const radioBox = await childFrame.$$("//span[@class='aDTYNe snByac OvPDhc OIC90c']")
    console.log(radioBox.length);
    for (let i of radioBox) {
        const value = await i.textContent();
        console.log(value)
        if (value?.includes('Other:')) {
            await i.click();
            await childFrame.locator("//input[contains(@class,'Hvn9fb')]").type('Welcome Playwright', { delay: 150 });
            break;
        }
    }



    const totalCheckbox = await childFrame.$$("//span[@class='aDTYNe snByac n5vBHf OIC90c']")
    console.log(totalCheckbox.length)
    for (let i of totalCheckbox) {
        const value = await i.textContent();
        console.log(value)
        if (value?.includes('General Web Automation')) {
            await i.click();
            break;
        }
    }

    // await childFrame.locator("(//span[@class='vRMGwf oJeWuf'])[1]").click()
    // const dropdown = await childFrame.$$("//span[@class='vRMGwf oJeWuf']")
    // console.log(dropdown.length);
    // for (let i of dropdown) {
    //     const value = (await i.innerText()).trim();
    //     console.log(value);
    //     if (value.includes('Yes')) {
    //         await page.waitForTimeout(2000);
    //         await i.focus();
    //         await i.click();
    //         break;
    //     }
    // }  Ask from ankit Sir
    
    

    await page.waitForTimeout(5000);
})