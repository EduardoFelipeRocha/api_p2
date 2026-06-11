const bcrypt = require('bcryptjs');
const env = require('../config/env');
const HttpError = require('../utils/httpError');
const { signToken } = require('../utils/tokens');
const users = require('../repositories/user.repository');

async function register(req, res) {
  const { name, email, password } = req.validated.body;
  const passwordHash = await bcrypt.hash(password, env.bcryptSaltRounds);
  const firstUser = await users.countUsers() === 0;

  try {
    const user = await users.createUser({
      name,
      email,
      passwordHash,
      role: firstUser ? 'admin' : 'user'
    });
    res.status(201).json({ user, token: signToken(user) });
  } catch (error) {
    if (error.code === '23505') {
      throw new HttpError(409, 'Email ja cadastrado.');
    }
    throw error;
  }
}

async function login(req, res) {
  const { email, password } = req.validated.body;
  const user = await users.findUserByEmail(email);

  if (!user) {
    throw new HttpError(401, 'Credenciais invalidas.');
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);

  if (!validPassword) {
    throw new HttpError(401, 'Credenciais invalidas.');
  }

  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at,
    updatedAt: user.updated_at
  };

  res.json({ user: safeUser, token: signToken(safeUser) });
}

module.exports = {
  register,
  login
};
