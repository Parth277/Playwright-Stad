import { test } from '@playwright/test';

test("Browser Control", async ({ page }) => 
  {
  
await page.goto("https://sauce-demo.myshopify.com/");


let u= page.url();
let t = await page.title();

console.log("URL is: " + u);
console.log("Title is: " + t);

await page.goBack();
await page.goForward(); 
await page.reload();

});

