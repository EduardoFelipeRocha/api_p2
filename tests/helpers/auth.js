const request = require('supertest');

async function createAdmin(app) {
  const response = await request(app)
    .post('/auth/register')
    .send({
      name: 'Admin User',
      email: 'admin@email.com',
      password: 'Senha1234'
    });

  return response.body;
}

async function createRegularUser(app) {
  const response = await request(app)
    .post('/auth/register')
    .send({
      name: 'Regular User',
      email: 'user@email.com',
      password: 'Senha1234'
    });

  return response.body;
}

module.exports = {
  createAdmin,
  createRegularUser
};
