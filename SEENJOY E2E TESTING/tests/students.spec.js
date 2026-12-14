
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://seenjoy.academy';

test.describe('Students Functionality Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(`${BASE_URL}/testimonials`);
        await page.getByRole('button', { name: 'English' }).click();
    });

    test('Explore testimonials', async ({ page }) => {
  await page.getByText('Your turnWrite your own storyExplore Courses').click();
  await page.getByRole('link', { name: 'Explore Courses' }).click();

});

});