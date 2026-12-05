import {expect, test} from '@playwright/test'
/*test("Understanding Assertions - valid login",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByText("Log in").click()
await page.getByLabel("Email:").fill("111Test@test.com")
await page.getByLabel("Password:").fill("111Test@test")
await page.getByRole("button",{name:'Log in'}).click()
//if the logout button is present the test is marked as passed otherwise fail
//await expect(page.getByLabel("Log out")).toBeVisible();

await expect(page.locator("a[href='/logout123']")).toBeVisible();
});*/
test("Understanding Assertions - Invalid login",async({ page })=>
{
await page.goto("https://demowebshop.tricentis.com/")
await page.getByText("Log in").click()
await page.getByLabel("Email:").fill("111Test@test.com")
await page.getByLabel("Password:").fill("xxxxxxx")
await page.getByRole("button",{name:'Log in'}).click()
//if the logout button is present the test is marked as passed otherwise fail
//await expect(page.getByLabel("Log out")).toBeVisible();

await expect( page.locator("div[class='message-error']"))
.toHaveText("Login was unsuccessful. Please correct the errors and try again.The credentials provided are incorrect")

});


