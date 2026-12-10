import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('REST API CRUD & Negative Scenarios', () => {
  test('GET /posts/1 returns valid post payload', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: 1,
    });
    expect(typeof body.title).toBe('string');
    expect(body.title.length).toBeGreaterThan(0);
  });

  test('POST /posts creates a new resource', async ({ request }) => {
    const payload = {
      title: 'Playwright API Automation',
      body: 'Testing REST endpoints with TypeScript',
      userId: 42,
    };

    const response = await request.post(`${BASE_URL}/posts`, {
      data: payload,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeDefined();
  });

  test('DELETE /posts/1 removes the resource', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);
  });

  test('GET /posts/999999 returns 404 for non-existent resource', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/999999`);
    expect(response.status()).toBe(404);
  });
});
