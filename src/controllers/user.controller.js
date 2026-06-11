const bcrypt = require('bcryptjs');
const env = require('../config/env');
const HttpError = require('../utils/httpError');
const users = require('../repositories/user.repository');

async function list(_req, res) {
  res.json(await users.listUsers());
}

async function get(req, res) {
  ensureSelfOrAdmin(req);
  const user = await users.findUserById(req.validated.params.id);

  if (!user) {
    throw new HttpError(404, 'Usuario nao encontrado.');
  }

  res.json(user);
}

async function create(req, res) {
  const { name, email, password, role } = req.validated.body;
  const passwordHash = await bcrypt.hash(password, env.bcryptSaltRounds);

  try {
    const user = await users.createUser({ name, email, passwordHash, role });
    res.status(201).json(user);
  } catch (error) {
    if (error.code === '23505') {
      throw new HttpError(409, 'Email ja cadastrado.');
    }
    throw error;
  }
}

async function update(req, res) {
  ensureSelfOrAdmin(req);
  const data = { ...req.validated.body };

  if (data.role && req.user.role !== 'admin') {
    throw new HttpError(403, 'Apenas administradores podem alterar perfis.');
  }

  if (data.password) {
    data.passwordHash = await bcrypt.hash(data.password, env.bcryptSaltRounds);
    delete data.password;
  }

  try {
    const user = await users.updateUser(req.validated.params.id, data);

    if (!user) {
      throw new HttpError(404, 'Usuario nao encontrado.');
    }

    res.json(user);
  } catch (error) {
    if (error.code === '23505') {
      throw new HttpError(409, 'Email ja cadastrado.');
    }
    throw error;
  }
}

async function remove(req, res) {
  const user = await users.deleteUser(req.validated.params.id);

  if (!user) {
    throw new HttpError(404, 'Usuario nao encontrado.');
  }

  res.status(204).send();
}

function ensureSelfOrAdmin(req) {
  if (req.user.role !== 'admin' && Number(req.user.sub) !== Number(req.validated.params.id)) {
    throw new HttpError(403, 'Acesso negado.');
  }
}

module.exports = {
  list,
  get,
  create,
  update,
  remove
};
