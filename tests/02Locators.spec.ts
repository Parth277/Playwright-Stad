import {test} from '@playwright/test'
test("Undestanding locators",async({ page })=>
{
// open the application in chrome browser
 await page.goto("https://demowebshop.tricentis.com/")


 //getbyplaceholder
 //page.getByPlaceholder("Search store123....")

 //locator getby text
 await page.getByText("Log in").click()
 await page.waitForTimeout(3000)
 //await page.getByRole("link",{name:"Log in"}).click()


 //locator is getby Label 
 //await page.getByLabel("Email:").fill("ITest@test.com")
 //locator getbyrole
 await page.getByRole("textbox",{name:"Email"}).fill("ITest@test.com")
 await page.waitForTimeout(3000)
 //locator getbyrole
await page.getByLabel("Password:").fill("ITest@test")

//all textbox methods
await page.getByLabel("Password:").clear()
await page.getByLabel("Password:").type("ITest@test")
const s = await page.getByLabel("Password:").inputValue()
console.log("Value in the textbox "+s)



await page.waitForTimeout(3000)
await page.getByRole("button",{name:'Log in'}).click()
//identify element with getbyTestID locator
//page.getByTestId("xyz").fill("testing123")

 await page.getByText("Books").first().click()

 //it will click on the 2nd ADD to cart button on the page
 await page.getByRole("button",{name:"Add to cart"}).nth(2).click()

 //absolute xpath
 //await page.locator("/html/body/div[4]/div[1]/div[4]/div[2]/div[2]/div[2]/div[3]/div[1]/div/div[2]/div[3]/div[2]/input").click()

//pass xpath as parameter to the page.locator()
 await page.locator("//input[contains(@onclick,'catalog/13')]").click()
 await page.waitForTimeout(3000)

 //pass css as parameter to the page.locator()
 await page.locator("input[onclick*='catalog/45/1/1']").click()

});




