const env = require('./config/env');
const createApp = require('./app');
const { connectMongo, disconnectMongo } = require('./db/mongo');
const { initPostgres, closePostgres } = require('./db/postgres');

async function bootstrap() {
  await connectMongo();
  await initPostgres();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`API rodando na porta ${env.port}`);
  });

  process.on('SIGTERM', () => shutdown(server));
  process.on('SIGINT', () => shutdown(server));
}

async function shutdown(server) {
  server.close(async () => {
    await disconnectMongo();
    await closePostgres();
    process.exit(0);
  });
}

bootstrap().catch((error) => {
  console.error('Falha ao iniciar a API:', error);
  process.exit(1);
});
