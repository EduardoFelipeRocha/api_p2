const { Pool } = require('pg');
const env = require('../config/env');

let pool;

function getPool() {
  if (!pool) {
    pool = new Pool(env.postgres);
  }

  return pool;
}

function setPool(customPool) {
  pool = customPool;
}

async function initPostgres() {
  await getPool().query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}

async function closePostgres() {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
}

module.exports = {
  getPool,
  setPool,
  initPostgres,
  closePostgres
};
