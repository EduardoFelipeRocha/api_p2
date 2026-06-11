const { getPool } = require('../db/postgres');

function mapUser(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function countUsers() {
  const result = await getPool().query('SELECT COUNT(*)::int AS total FROM users');
  return result.rows[0].total;
}

async function createUser({ name, email, passwordHash, role = 'user' }) {
  const result = await getPool().query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, LOWER($2), $3, $4)
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, passwordHash, role]
  );

  return mapUser(result.rows[0]);
}

async function findUserByEmail(email) {
  const result = await getPool().query(
    'SELECT id, name, email, password_hash, role, created_at, updated_at FROM users WHERE email = LOWER($1)',
    [email]
  );

  return result.rows[0] || null;
}

async function findUserById(id) {
  const result = await getPool().query(
    'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
    [id]
  );

  return mapUser(result.rows[0]);
}

async function listUsers() {
  const result = await getPool().query(
    'SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY id ASC'
  );

  return result.rows.map(mapUser);
}

async function updateUser(id, { name, email, passwordHash, role }) {
  const fields = [];
  const values = [];

  if (name !== undefined) {
    values.push(name);
    fields.push(`name = $${values.length}`);
  }

  if (email !== undefined) {
    values.push(email);
    fields.push(`email = LOWER($${values.length})`);
  }

  if (passwordHash !== undefined) {
    values.push(passwordHash);
    fields.push(`password_hash = $${values.length}`);
  }

  if (role !== undefined) {
    values.push(role);
    fields.push(`role = $${values.length}`);
  }

  if (fields.length === 0) {
    return findUserById(id);
  }

  values.push(id);
  const result = await getPool().query(
    `UPDATE users
     SET ${fields.join(', ')}, updated_at = NOW()
     WHERE id = $${values.length}
     RETURNING id, name, email, role, created_at, updated_at`,
    values
  );

  return mapUser(result.rows[0]);
}

async function deleteUser(id) {
  const result = await getPool().query(
    'DELETE FROM users WHERE id = $1 RETURNING id, name, email, role, created_at, updated_at',
    [id]
  );

  return mapUser(result.rows[0]);
}

module.exports = {
  countUsers,
  createUser,
  findUserByEmail,
  findUserById,
  listUsers,
  updateUser,
  deleteUser
};
