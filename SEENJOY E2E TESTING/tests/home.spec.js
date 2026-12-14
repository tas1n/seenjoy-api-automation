import {test, expect} from '@playwright/test';
const BASE_URL = 'https://seenjoy.academy';

test('Home page should load successfully', async({page})=>{
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(BASE_URL);
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveTitle(/Seenjoy Academy/i);
})

test('Navigation menu should be visible', async({page})=>{
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    await page.getByRole('button', {name: 'English'}).click();
    await page.getByRole('navigation').getByRole('link', { name: 'Courses' }).click();
    await page.getByRole('navigation').getByRole('link', {name: 'About'}).click();
    await page.getByRole('navigation').getByRole('link', {name: 'Students'}).click();
    await page.getByRole('navigation').getByRole('link', {name: 'FAQ'}).click();
    await page.getByRole('navigation').getByRole('link', {name: 'Contact'}).click();
    await page.getByRole('button', {name:'Switch to dark mode'}).click();
    await page.getByRole('link', {name:'Cart (0)'}).click();

})

test('Scroll to bottom', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
    });
});

test('Footer should display important information and links', async ({ page }) => {

    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();
    await expect(
        footer.getByText('SEENJOY ACADEMY', { exact: true })).toBeVisible();

    await expect(
        footer.getByText('Privacy Policy')).toBeVisible();

    await expect(
        footer.getByText('Refund Policy')).toBeVisible();

    await expect(
        footer.getByText('Terms & Conditions')).toBeVisible();
});