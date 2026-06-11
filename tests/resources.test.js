const request = require('supertest');
const { startTestApp, resetDatabases, stopTestApp } = require('./helpers/testApp');
const { createAdmin, createRegularUser } = require('./helpers/auth');

const resources = [
  {
    path: '/cars',
    createPayload: {
      brand: 'Toyota',
      model: 'Corolla',
      year: 2024,
      color: 'Prata',
      price: 145000
    },
    updatePayload: { color: 'Preto' },
    updatedField: ['color', 'Preto']
  },
  {
    path: '/motorcycles',
    createPayload: {
      brand: 'Honda',
      model: 'CB 500F',
      year: 2024,
      engineCapacity: 500,
      price: 42000
    },
    updatePayload: { price: 40000 },
    updatedField: ['price', 40000]
  },
  {
    path: '/clothing-brands',
    createPayload: {
      name: 'Reserva',
      country: 'Brasil',
      category: 'Casual',
      foundedYear: 2004
    },
    updatePayload: { category: 'Moda masculina' },
    updatedField: ['category', 'Moda masculina']
  }
];

let app;
let adminToken;
let userToken;

beforeAll(async () => {
  app = await startTestApp();
});

beforeEach(async () => {
  await resetDatabases();
  const admin = await createAdmin(app);
  const user = await createRegularUser(app);
  adminToken = admin.token;
  userToken = user.token;
});

afterAll(async () => {
  await stopTestApp();
});

describe.each(resources)('CRUD $path', ({ path, createPayload, updatePayload, updatedField }) => {
  test('bloqueia acesso sem token', async () => {
    const response = await request(app).get(path);
    expect(response.status).toBe(401);
  });

  test('executa create, list, get, update e delete', async () => {
    const forbidden = await request(app)
      .post(path)
      .set('Authorization', `Bearer ${userToken}`)
      .send(createPayload);

    expect(forbidden.status).toBe(403);

    const created = await request(app)
      .post(path)
      .set('Authorization', `Bearer ${adminToken}`)
      .send(createPayload);

    expect(created.status).toBe(201);
    expect(created.body._id).toBeDefined();

    const listed = await request(app)
      .get(path)
      .set('Authorization', `Bearer ${userToken}`);

    expect(listed.status).toBe(200);
    expect(listed.body).toHaveLength(1);

    const found = await request(app)
      .get(`${path}/${created.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(found.status).toBe(200);
    expect(found.body._id).toBe(created.body._id);

    const updated = await request(app)
      .put(`${path}/${created.body._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send(updatePayload);

    expect(updated.status).toBe(200);
    expect(updated.body[updatedField[0]]).toBe(updatedField[1]);

    const deleted = await request(app)
      .delete(`${path}/${created.body._id}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(deleted.status).toBe(204);
  });
});
