import { expect, test } from '@playwright/test';

/*test('Handle JavaScript Alert', async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on('dialog',async (dialog)=>
    {
        const s = dialog.message();
        console.log("Text is "+s)
        await dialog.accept();
    });
 
   page.locator("button[onclick='jsAlert()']").click()
   await expect(page.locator("p[id='result']")).toHaveText("You successfully clicked an alert");

});*/
test('Handle JavaScript Confirm', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
   page.on('dialog',async (dialog)=>
    {
        const s = dialog.message();
        console.log("Text is "+s)
        await dialog.dismiss();
    });
 
   page.locator("button[onclick='jsConfirm()']").click()
   await expect(page.locator("p[id='result']")).toHaveText("You clicked: Cancel");

   
});
test('Handle JavaScript Prompt', async ({ page }) => {
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
   page.on('dialog',async (dialog)=>
    {
        const s = dialog.message();
        console.log("Text is "+s)
        await dialog.accept("testing")
    });
 
   page.locator("button[onclick='jsPrompt()']").click()
   await expect(page.locator("p[id='result']")).toHaveText("You entered: testing");

});