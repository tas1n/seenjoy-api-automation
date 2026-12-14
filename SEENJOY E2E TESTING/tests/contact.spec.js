// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://seenjoy.academy/contact');
//   await page.getByRole('button', { name: 'English' }).click();
//   await page.getByRole('link', { name: 'View Catalog' }).click();
//   await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
//   await page.getByRole('main').getByRole('link', { name: 'YouTube' }).click();
//   await page.locator('#page-header').getByText('Seenjoy', { exact: true }).click();
// });

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://seenjoy.academy';

test.describe('Contact Page Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(`${BASE_URL}/contact`);
        await page.getByRole('button', { name: 'English' }).click();
    });

    test('Contact page should load successfully', async ({ page }) => {
        await expect(page).toHaveURL(`${BASE_URL}/contact`);

        await expect(
            page.getByRole('link', { name: 'View Catalog' })
        ).toBeVisible();
    });

    test('Student can navigate to Course Catalog', async ({ page }) => {
        await page.getByRole('link', { name: 'View Catalog' }).click();

        await expect(page).toHaveURL(`${BASE_URL}/courses`);
    });

    test('Student can navigate to Contact page from navigation menu', async ({ page }) => {
        await page.getByRole('navigation')
            .getByRole('link', { name: 'Contact' })
            .click();

        await expect(page).toHaveURL(`${BASE_URL}/contact`);
    });

    test('Student can open YouTube link', async ({ page }) => {
        await page.getByRole('main').getByRole('link', { name: 'YouTube' }).click();

    });


});