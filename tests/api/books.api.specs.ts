import { test, expect } from '@playwright/test';

test('Validate API list and one title from UI', async ({ request }) => {
    const res = await request.get('https://demoqa.com/BookStore/v1/Books');
    expect(res.status()).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data.books)).toBeTruthy();
    expect(data.books.lenght).toBeGreaterThan(0);

    const exists = data.books.some((b: any) => typeof b.title === 'string' && b.title.includes('Git Pocket Guide'));
    expect(exists).toBeTruthy();

    console.log('API OK: returned ${data.books.length} books includes "Git Pocket Guide"')
})