
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://seenjoy.academy';

test.describe('Student Dashboard Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        
        await page.goto(`${BASE_URL}/login`);

        await page.getByRole('button', { name: 'English' }).click();
        await page.getByRole('link', { name: 'Sign in' }).click();

    const username = page.locator('input[name="username"]');
    const password = page.locator('input[type="password"]');

    await username.fill('humairatasin79@gmail.com');
    await password.fill('Tasin05@');

    await page.getByRole('button', { name: 'Sign in' }).click();
    });

   
    test('Student can access dashboard', async ({ page }) => {
        await expect(page).toHaveURL(`${BASE_URL}/dashboard`);
    });


    test('My Courses displays empty state', async ({ page }) => {
        await expect(page.getByText("You haven't enrolled in any course yet.")).toBeVisible();
    });

    test('Student can access Payments', async ({ page }) => {
    await page.getByRole('link', { name: 'Payments' }).click();

    await expect(page).toHaveURL(`${BASE_URL}/dashboard/payments`);
});


    test('Student can access Settings', async ({ page }) => {
        await page.getByRole('link', { name: 'Settings' }).click();
        await expect(page).toHaveURL(`${BASE_URL}/dashboard/settings`);

    });

});
