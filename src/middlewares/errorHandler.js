const env = require('../config/env');

function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const response = {
    message: statusCode === 500 ? 'Erro interno do servidor.' : error.message
  };

  if (env.nodeEnv !== 'production' && statusCode === 500) {
    response.detail = error.message;
  }

  res.status(statusCode).json(response);
}

module.exports = errorHandler;
