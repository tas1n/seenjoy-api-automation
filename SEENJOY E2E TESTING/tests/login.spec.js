
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://seenjoy.academy';
async function openLoginPage(page) {
    await page.goto(`${BASE_URL}/login`);

    const englishButton = page.getByRole('button', {
        name: 'English'
    });

    if (await englishButton.isVisible()) {
        await englishButton.click();
    }

    await expect(page).toHaveURL(`${BASE_URL}/login`);
}

    test('Login page should load successfully', async ({ page }) => {
        await openLoginPage(page);
        await expect(page.locator('body')).toBeVisible();

    });

test('Login with invalid username', async ({ page }) => {
    await openLoginPage(page);
    const username = page.locator('input[name="username"]');
    const password = page.locator('input[type="password"]');

    await expect(username).toBeVisible();

    await username.fill('invaliduser@example.com');
    await password.fill('Test123456!');

    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL(`${BASE_URL}/login`);
});

test('Login with empty fields', async({page})=>{
    await openLoginPage(page);

    await page.getByRole('button', {name:'sign in'}).click();
})

test('Login with empty email', async({page})=>{
    await openLoginPage(page)

    await page.locator('input[type="password"]').fill("Tasin05@");
    await page.getByRole('button', {name:'sign in'}).click();
})