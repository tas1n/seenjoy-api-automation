// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://seenjoy.academy/faq');
//   await page.getByRole('button', { name: 'English' }).click();
//   await page.getByRole('heading', { name: 'If I miss a live class, will' }).click();
//   await page.getByText('+').first().click();
//   await page.getByText('02Do I need any prior experience?+').click();
//   await page.getByText('02Do I need any prior experience?+').click();
//   await page.getByRole('link', { name: 'Contact us' }).click();
// });

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://seenjoy.academy';

test.describe('FAQ Page Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(`${BASE_URL}/faq`);
        await page.getByRole('button', { name: 'English' }).click();
    });

    test('FAQ page should load successfully', async ({ page }) => {
        await expect(page).toHaveURL(`${BASE_URL}/faq`);

        await expect(
            page.getByRole('heading', {name: 'If I miss a live class, will'})).toBeVisible();
    });

    test('Student can expand an FAQ question', async ({ page }) => {
        await page.getByText('+').first().click();
    });

    test('Student can expand and collapse an FAQ question', async ({ page }) => {
        const question = page.getByText(
            'Do I need any prior experience?+'
        );

        await question.click();
        
    });

    test('Student can navigate to Contact page from FAQ', async ({ page }) => {
        await page.getByRole('link', { name: 'Contact us' }).click();

        await expect(page).toHaveURL(`${BASE_URL}/contact`);
    });

});