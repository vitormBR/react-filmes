const { can } = require('../config/permissions');
const resources = require('../config/resources');

function createHttpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function requireLogin(req, res, next) {
  if (!req.session.user) return res.redirect('/login');
  next();
}

function loadResource(req, res, next) {
  const resource = resources[req.params.resourceName];
  if (!resource) return next(createHttpError(404, 'Página não encontrada.'));
  res.locals.resource = resource;
  res.locals.resourceName = req.params.resourceName;
  next();
}

// Autorização: só passa se o papel do usuário permite a ação no recurso.
function authorize(action) {
  return (req, res, next) => {
    const { role } = req.session.user;
    if (!can(role, req.params.resourceName, action)) {
      return next(createHttpError(403, 'Você não tem permissão para acessar esta página.'));
    }
    next();
  };
}

module.exports = { requireLogin, loadResource, authorize };
