import {test} from '@playwright/test'
test("Browser control",async({ page })=>
{
// open the application in chrome browser
 await page.goto("https://sauce-demo.myshopify.com/")
 
 //returns url of the page.
  const u = page.url();

//returns the title of the page.
 const t = await page.title();

 console.log("URL "+u)
 console.log("Title "+t)
 await page.goBack();
 await page.goForward();
 await page.reload();
 //setting the size of window
 await page.setViewportSize({ width: 800, height: 600 })
 await page.close();
});
