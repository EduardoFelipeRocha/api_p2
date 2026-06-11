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

describe('Auth endpoints', () => {
  test('POST /auth/register cria o primeiro usuario como admin e retorna token', async () => {
    const response = await request(app)
      .post('/auth/register')
      .send({ name: 'Admin', email: 'admin@email.com', password: 'Senha1234' });

    expect(response.status).toBe(201);
    expect(response.body.token).toBeDefined();
    expect(response.body.user).toMatchObject({
      id: 1,
      email: 'admin@email.com',
      role: 'admin'
    });
    expect(response.body.user.password_hash).toBeUndefined();
  });

  test('POST /auth/login autentica usuario existente', async () => {
    await request(app)
      .post('/auth/register')
      .send({ name: 'Admin', email: 'admin@email.com', password: 'Senha1234' });

    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'admin@email.com', password: 'Senha1234' });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
    expect(response.body.user.role).toBe('admin');
  });

  test('POST /auth/login rejeita credenciais invalidas', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'naoexiste@email.com', password: 'Senha1234' });

    expect(response.status).toBe(401);
  });
});
