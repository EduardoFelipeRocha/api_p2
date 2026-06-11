const request = require('supertest');
const { startTestApp, resetDatabases, stopTestApp } = require('./helpers/testApp');
const { createAdmin, createRegularUser } = require('./helpers/auth');

let app;
let adminToken;
let userToken;
let userId;

beforeAll(async () => {
  app = await startTestApp();
});

beforeEach(async () => {
  await resetDatabases();
  const admin = await createAdmin(app);
  const user = await createRegularUser(app);
  adminToken = admin.token;
  userToken = user.token;
  userId = user.user.id;
});

afterAll(async () => {
  await stopTestApp();
});

describe('Users endpoints', () => {
  test('GET /users exige admin', async () => {
    const forbidden = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${userToken}`);

    expect(forbidden.status).toBe(403);

    const response = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
  });

  test('POST /users cria usuario pelo admin', async () => {
    const response = await request(app)
      .post('/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Novo Admin',
        email: 'novo.admin@email.com',
        password: 'Senha1234',
        role: 'admin'
      });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      email: 'novo.admin@email.com',
      role: 'admin'
    });
  });

  test('GET /users/:id permite usuario buscar a si mesmo', async () => {
    const response = await request(app)
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(userId);
  });

  test('PUT /users/:id atualiza usuario', async () => {
    const response = await request(app)
      .put(`/users/${userId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'Usuario Atualizado' });

    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Usuario Atualizado');
  });

  test('DELETE /users/:id remove usuario pelo admin', async () => {
    const response = await request(app)
      .delete(`/users/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(response.status).toBe(204);
  });
});
