import {expect, test} from '@playwright/test'
/*test('Understanding keyboard actions', async ({ page }) => {
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("input[id='newsletter-email']").fill("Mobile")
await page.waitForTimeout(3000)
await page.press("input[id='newsletter-email']", 'Backspace');
await page.waitForTimeout(3000)
});*/

test('Understanding Mouse actions', async ({ page }) => {
 await page.goto("https://demowebshop.tricentis.com/")
 //hover over
 await page.getByRole('link',{name:'COMPUTERS'}).first().hover()
  await page.waitForTimeout(3000)
  //right click
  await page.locator("input[id='newsletter-email']").click({button:'right'})
  await page.waitForTimeout(3000)
  //java script method
 await page.evaluate(()=>
 {
 window.scroll(0,400);
 })
 //mouse wheel method
 //await page.mouse.wheel(0, 300);
});