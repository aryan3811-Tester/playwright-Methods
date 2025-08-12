const {test, expect} = require('@playwright/test');

test('frames', async({page}) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  const allFrames = page.frames();
  console.log(`Total number of frames: ${allFrames.length}`);

const frame1 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})

await frame1.locator("input[name='mytext1']").fill('Hello from Frame 1');

await page.waitForTimeout(2000); // Wait for 2 seconds to observe the filled text   
});