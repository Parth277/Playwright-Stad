import { test, expect } from '@playwright/test';

/* ----------------------------------------------------------------
 * GROUP 1: Home page  (all tests are about the same feature)
 * - You can put any number of tests inside one group
 * - Tests run in the order written (top to bottom)
 * ---------------------------------------------------------------- */
test.describe('Home Page', () => {

  test('1. title is correct', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle('Demo Web Shop');
  });

  test('2. search box is visible', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page.locator('#small-searchterms')).toBeVisible();
  });

  test('3. login link is visible', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
  });

});


 // RUNNING ONLY ONE GROUP:  test.describe.only()

 /*test.describe.only('Only this group runs', () => {
  test('runs alone', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
   await expect(page).toHaveTitle('Demo Web Shop');
  });
 }); */


 
 // RUNNING ONLY ONE GROUP:  test.describe.only()

 test.describe.skip('skip group', () => {
  test('runs alone', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
   await expect(page).toHaveTitle('Demo Web Shop');
  });
 }); 