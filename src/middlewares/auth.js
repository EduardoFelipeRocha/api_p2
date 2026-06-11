const HttpError = require('../utils/httpError');
const { verifyToken } = require('../utils/tokens');

function authenticate(req, _res, next) {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');

  if (type !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Token de autenticacao ausente.'));
  }

  try {
    req.user = verifyToken(token);
    return next();
  } catch (_error) {
    return next(new HttpError(401, 'Token de autenticacao invalido ou expirado.'));
  }
}

function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new HttpError(403, 'Acesso negado.'));
    }

    return next();
  };
}

module.exports = {
  authenticate,
  authorize
};
