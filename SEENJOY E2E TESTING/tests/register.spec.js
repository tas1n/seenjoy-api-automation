
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://seenjoy.academy';
// test('register', async({page})=>{
//     await page.goto(`${BASE_URL}/register`);
// })
test.describe('Registration Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(`${BASE_URL}/register`);
        await page.getByRole('button', { name: 'English' }).click();
    });

    test('Registration with invalid email', async ({ page }) => {
        await page.locator('[placeholder="Your name"]').fill('Test User');
        await page.locator('[placeholder="you@example.com"]').fill('invalidemail@example.com');
        await page.getByLabel('Country code').selectOption('BD');
        await page.getByRole('textbox', { name: 'Phone number' }).click();
        await page.getByRole('textbox', { name: 'Phone number' }).fill('1236547897');
      await page.locator('input[name="password"]').click();
      await page.locator('input[name="password"]').fill('11111111');
      await page.getByRole('button', { name: 'Send verification code' }).click();

        await expect(page).toHaveURL(/register/);
    });

    test(' Registration with empty fields', async ({ page }) => {
        await page.getByRole('button', { name: 'Send verification code' }).click();

        await expect(page).toHaveURL(/register/);
    });

    test('Registration without name', async ({ page }) => {
    await page.locator('[placeholder="you@example.com"]').fill('newemail@example.com');
    await page.getByLabel('Country code').selectOption('BD');
    await page.getByRole('textbox', { name: 'Phone number' }).click();
    await page.getByRole('textbox', { name: 'Phone number' }).fill('1236547897');
      await page.locator('input[name="password"]').click();
      await page.locator('input[name="password"]').fill('11111111');
      await page.getByRole('button', { name: 'Send verification code' }).click();
    });

});
