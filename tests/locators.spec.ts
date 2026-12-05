
import { test } from '@playwright/test';

test("Understanding Locators", async ({ page }) => {

  // Open the application
  await page.goto("https://demowebshop.tricentis.com/");

  // GetByPlaceholder
  await page.getByPlaceholder("Search store").fill("Books");

  // GetByText
  await page.getByText("Log in").click();
  await page.waitForTimeout(3000);

  // GetByLabel
  // await page.getByLabel("Email:").fill("ITest@test.com");

  // GetByRole - Email
  await page.getByRole("textbox", { name: "Email" }).fill("ITest@test.com");
  await page.waitForTimeout(3000);

  // GetByLabel - Password
  await page.getByLabel("Password:").fill("ITest@test");
  await page.waitForTimeout(3000);

  // GetByRole - Login button
  await page.getByRole("button", { name: "Log in" }).click();

  // GetByTestId
  // await page.getByTestId("xyz").fill("testing123");

  // Navigate to Books
  await page.getByRole("link", { name: "BOOKS" }).click();

  // Click the 3rd Add to cart button (index starts at 0)
  await page.getByRole("button", { name: "Add to cart" }).nth(2).click();

  // Absolute XPath
  await page.locator(
    "/html/body/div[4]/div[1]/div[4]/div[2]/div[2]/div[2]/div[3]/div[1]/div/div[2]/div[3]/div[2]/input"
  ).click();

  // Relative XPath
  await page.locator("//input[contains(@onclick,'catalog/13')]").click();
  await page.waitForTimeout(3000);

  // CSS Selector
  await page.locator("input[onclick*='catalog/45/1/1']").click();

});
