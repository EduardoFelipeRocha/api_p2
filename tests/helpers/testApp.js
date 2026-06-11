const mongoose = require('mongoose');
const createApp = require('../../src/app');
const { connectMongo, disconnectMongo } = require('../../src/db/mongo');
const { getPool, initPostgres, closePostgres } = require('../../src/db/postgres');

async function startTestApp() {
  await connectWithRetry(connectMongo);
  await connectWithRetry(initPostgres);
  return createApp();
}

async function resetDatabases() {
  await mongoose.connection.dropDatabase();
  await getPool().query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
}

async function stopTestApp() {
  await disconnectMongo();
  await closePostgres();
}

async function connectWithRetry(fn, retries = 15) {
  let lastError;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await fn();
      return;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  throw lastError;
}

module.exports = {
  startTestApp,
  resetDatabases,
  stopTestApp
};
