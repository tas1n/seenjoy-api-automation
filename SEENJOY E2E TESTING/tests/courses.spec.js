
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://seenjoy.academy';

async function openCoursesPage(page) {
    await page.goto(`${BASE_URL}/courses`);

    const englishButton = page.getByRole('button', {
        name: 'English'
    });

    if (await englishButton.isVisible()) {
        await englishButton.click();
    }

    await expect(page).toHaveURL(`${BASE_URL}/courses`);
}

test('CP_001 - Courses page should load successfully', async ({ page }) => {

    await openCoursesPage(page);
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveTitle(/Courses.*Seenjoy Academy/i);
});


test('CP_002 - Course listing section should be visible', async ({ page }) => {

    await openCoursesPage(page);
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).not.toBeEmpty();
});

test('CP_003 - Available courses should be displayed', async ({ page }) => {

    await openCoursesPage(page);
    await expect( page.getByRole('link', { name: 'Fitness for All' })).toBeVisible();
    await expect(page.getByRole('link', {name: 'Content Creation and Personal Branding 101 Batch 2'})).toBeVisible();

    await expect(
        page.getByRole('link', {
            name: 'Speak To Win Masterclass Batch 2'})).toBeVisible();
});

test('Course prices should be displayed', async ({ page }) => {

    await openCoursesPage(page);
    await expect(page.getByText('৳ 449').first()).toBeVisible();
    await expect(page.getByText('৳ 399').first()).toBeVisible();
    await expect(page.getByText('৳ 349').first()).toBeVisible();
});


test('Course images should be visible', async ({ page }) => {

    await openCoursesPage(page);
    const fitnessCourse = page.locator('article'
    ).filter({has: page.getByRole('heading', {name: 'Fitness for All'})});

    await expect(
        fitnessCourse.getByRole('img', {
            name: 'Fitness for All'})).toBeVisible();
});


test(' Course details links should be available', async ({ page }) => {

    await openCoursesPage(page);

    const detailsLink = page.getByRole('link', {
        name: 'View Program & Enroll'
    });

    await expect(detailsLink).toBeVisible();
    await expect(detailsLink).toHaveAttribute('href','/courses/fitness-for-all');
});

test('User should be able to open course details', async ({ page }) => {

    await openCoursesPage(page);
    await page.getByRole('link', {name:'View Program & Enroll'}).click();
    await expect(page).toHaveURL(`${BASE_URL}/courses/fitness-for-all`);
});

test(' Course details page should display its heading', async ({ page }) => {

    await page.goto(`${BASE_URL}/courses/fitness-for-all`);

    await expect(page.locator('h1')).toBeVisible();

    await expect(page.locator('h1')).not.toBeEmpty();
});

test(' Course details page should display program information', async ({ page }) => {

    await page.goto(`${BASE_URL}/courses/fitness-for-all`);

    await expect(page.locator('body')).toContainText(/Public Community/i);

    await expect(page.locator('body')).toContainText(/Q\/A Session/i);

    await expect(page.locator('body')).toContainText(/GuideBooks \(PDF\)/i);
});


test('Combo offer details link should be available', async ({ page }) => {

    await openCoursesPage(page);

    const detailsLink = page.getByRole('link', {
        name: 'View details',
        exact: true
    });

    await expect(detailsLink).toBeVisible();
    await expect(detailsLink).toHaveAttribute(
        'href','/combos/better-start-2027');
});

test('User should be able to navigate back to Courses page', async ({ page }) => {

    await page.goto(`${BASE_URL}/courses/fitness-for-all`);
    await page.locator('a[href="/courses"]').first().click();
    await expect(page).toHaveURL(`${BASE_URL}/courses`);
});
