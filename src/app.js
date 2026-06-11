const express = require('express');
const swaggerUi = require('swagger-ui-express');
const applySecurity = require('./middlewares/security');
const routes = require('./routes');
const swaggerSpec = require('./docs/swagger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

function createApp() {
  const app = express();

  applySecurity(app);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use(routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
