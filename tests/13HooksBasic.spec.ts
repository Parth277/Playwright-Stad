 import { test, expect } from '@playwright/test';

test.describe('First Group', () => {
  test('A', async ({ page }) => {
   console.log("Test A");
  });
  test('B', async ({ page }) => {
   console.log("Test B");
  });
  test('C', async ({ page }) => {
   console.log("Test C");
  });
    test.beforeAll(async ({}, testInfo) => {
    console.log("Before all tests");
    console.log("Test Name is "+testInfo.title);
  });
  
});

test.describe('Second Group', () => {
  test('D', async ({ page }) => {
   console.log("Test D");
  });
  test('E', async ({ page }) => {
   console.log("Test E");
  });
  test('F', async ({ page }) => {
   console.log("Test F");
  });
     test.beforeAll(async ({}, testInfo) => {
    console.log("Before all tests");
    console.log("Test Name is "+testInfo.title);
  });
    test.afterAll(async ({}, testInfo) => {
    console.log("After all tests");
  });
 });

  test.beforeEach(async ({ page }) => {
    console.log("Before each test");
  });
    test.afterEach(async ({ page }) => {
    console.log("After each test");
  });

  
 
