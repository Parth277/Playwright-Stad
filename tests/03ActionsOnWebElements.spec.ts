import {test} from '@playwright/test'
/*test("Understanding action on textboxes",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
//all textbox methods
await page.getByLabel("Password:").fill("ITest@test")
await page.getByLabel("Password:").clear()
await page.getByLabel("Password:").type("ITest@test")
const s = await page.getByLabel("Password:").inputValue()
console.log("Value in the textbox "+s)
 
})

test("Understanding action on radio button",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
//all radio methods
console.log("Radio button is checked ?" +await page.getByLabel("Poor").isEnabled());
await page.getByLabel("Poor").check();
await page.waitForTimeout(3000)
//can give error
//await page.getByLabel("Poor").uncheck();
console.log("Radio button is checked ?" +await page.getByLabel("Excellent").isEnabled());
 })

test("Understanding action on checkbox",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByText("Log in").click()
await page.getByLabel("Remember me?").check();
console.log("Checkbox is checked ?"+await page.getByLabel("Remember me?").isChecked())
await page.waitForTimeout(3000)
await page.getByLabel("Remember me?").uncheck();
console.log("Checkbox is checked ?"+ await page.getByLabel("Remember me?").isChecked())

})*/

test("Understanding action on dropdown",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
 await page.getByText("Books").first().click();


 await page.locator("select[name='products-orderby']")
 .selectOption({label:'Price: High to Low'});
await page.waitForTimeout(3000)
  await page.locator("select[name='products-orderby']")
  .selectOption("https://demowebshop.tricentis.com/books?orderby=5")
await page.waitForTimeout(3000)
//this method will return the current value selected drop down
    console.log(await page.locator("select[name='products-orderby']").inputValue())

      console.log(await page.locator("select[name='products-orderby']"))
})

