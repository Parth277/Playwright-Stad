import { test, expect } from '@playwright/test';
/*test('File Upload', async ({ page }) => {

await page.goto("https://the-internet.herokuapp.com/upload")
//uploading a single file
page.locator("input[id='file-upload']").setInputFiles("C:\Alka\PlaywrightContent\HTMLVsDom.png")
//uploading multiple files - give array of files as parameter 
//page.locator("input[id='file-upload']").setInputFiles(['C:\Alka\PlaywrightContent\HTMLVsDom.png','C:\Alka\PlaywrightContent\HTMLVsDom.png'])
});*/
test('File Download', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/download');
    const downloadPromise=page.waitForEvent("download")
    await page.getByText('1-upload-fixture-sized.pdf').click();
    const download = await downloadPromise;
    await download.saveAs("C:\Alka\PlaywrightContent");

    console.log("Suggested file path is "+download.suggestedFilename())
    console.log("Path is"+ await download.path())
    

});