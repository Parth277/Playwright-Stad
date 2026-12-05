import {expect, test} from '@playwright/test'
test('Verify Google search auto-suggestions', async ({ page }) => {
await page.goto("https://www.google.com/")
const searchBox = page.getByRole('combobox',{name:'Search'})
await searchBox.fill("Playwright automation")
const suggestions = page.locator("ul[role='listbox']")

//test if the auto suggestions are visible
await expect(suggestions.first()).toBeVisible()
//await expect(suggestions).toBeVisible()
const suggestionElements = await suggestions.all()
for(const s of suggestionElements)
{
 console.log(await s.innerText())
}
// testing if there are 10 suggestions
 await page.waitForTimeout(6000)
expect(suggestionElements.length).toEqual(2)
});