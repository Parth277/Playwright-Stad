import {test} from '@playwright/test'
/*test("Understanding multiple locators with all",async({ page })=>
{

await page.goto("https://demowebshop.tricentis.com/")
const Options =await page.locator("li[class='answer']").all();
console.log("Total Options = "+Options.length) 
for(let i=0;i<Options.length;i++)
{
    console.log("Option "+i+await Options[i].allInnerTexts());
    Options[i].getByRole("radio").click()
     await page.waitForTimeout(3000)
}

})*/
test("Understanding multiple locators with  page.$$",async({ page })=>
{

await page.goto("https://demowebshop.tricentis.com/")
const Options2 = await page.$$("li[class='answer']")
console.log("Total Options = "+Options2.length) 
for(let i=0;i<Options2.length;i++)
{
    console.log("Option "+i+await Options2[i].innerText());
  
  //cannot use getByRole because Options2[i] is not storing locator it is storing element handle
   // Options2[i].getByRole("radio").click()
}

});