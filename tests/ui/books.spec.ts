import { test, expect } from '@playwright/test';
test ('Validate book details in DemoQA Book Store', async ({ page }) => {
    await page.goto('https://demoqa.com/books');

    const firstBook = page.locator('.rt-tbody .rt-tr-group').first();
    const firstTitle = await firstBook.locator('.rt-td a').innerText();

    const uiTitle = await page.locator('#title-label ~ label').innerText();
    const uiAuthor = await page.locator('#author-label ~label').innerText();
    const uiDesc = await page.locator('#description-label ~ label').innerText();

    expect(uiTitle).toBeTruthy();
    expect(uiAuthor).toBeTruthy();
    expect(uiDesc).toBeTruthy();

    console.log('Book validated: ${uiTitle} by ${uiAuthor}');
    await page.screenshot({ path: 'screenshots/${uiTitle.replace(/\s/g, )}.png', fullPage: true });
    expect(uiTitle).toContain(firstTitle);
});