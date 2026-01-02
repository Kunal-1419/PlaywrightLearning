import { test, expect, Locator } from "@playwright/test";

test("Handle iFrame", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // Total No of frames 
  const frames = page.frames();
  console.log(frames.length);



  // Using Page.frame 
  // const frame_1 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html" }) ;
  // if(frame_1){
  //     await frame_1.locator("input[name='mytext1']").fill("Mohit");
  //     // await frame_1.fill("input[name='mytext1","Mohit");
  // }
  // else{
  //     console.log("Frame does not exist");
  // }



  // Using frame.locator 
  const textBox = page.frameLocator("[src='frame_1.html']").locator("input[name='mytext1']");
  await textBox.fill("Mohit Gera");
  await page.waitForTimeout(5000);
})

test.only("Child Iframe", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");
  const frame3 = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_3.html" });
  if (frame3) {
    const textBox3 = frame3.locator("input[name='mytext3']");
    await textBox3.fill("Mohit Gera");

    const childFrame = frame3.childFrames();
    const radio = childFrame[0].getByLabel("I am a human");
    await radio.click();
    await expect(radio).toBeChecked();
  }

})