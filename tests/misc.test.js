const request = require('supertest');
const { startTestApp, resetDatabases, stopTestApp } = require('./helpers/testApp');

let app;

beforeAll(async () => {
  app = await startTestApp();
});

beforeEach(async () => {
  await resetDatabases();
});

afterAll(async () => {
  await stopTestApp();
});

describe('Misc endpoints', () => {
  test('GET /health retorna status da API', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /api-docs disponibiliza Swagger UI', async () => {
    const response = await request(app).get('/api-docs/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('Swagger UI');
  });
});
