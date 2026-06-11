const HttpError = require('../utils/httpError');

function notFound(req, _res, next) {
  next(new HttpError(404, `Rota nao encontrada: ${req.method} ${req.originalUrl}`));
}

module.exports = notFound;
