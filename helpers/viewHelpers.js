const { can } = require('../config/permissions');
const resources = require('../config/resources');

// Texto exibido em uma célula da listagem.
function formatCell(record, field) {
  if (field.type === 'multiselect') {
    return record[field.association].map((item) => item[field.options.labelField]).join(', ') || '—';
  }
  if (field.type === 'select') {
    const related = record[field.association];
    return related ? related[field.options.labelField] : '—';
  }
  return record[field.name] ?? '—';
}

// Valor atual de um campo no formulário (ou lista de ids para multiselect).
function fieldValue(record, field) {
  if (!record || field.type === 'password') return '';
  if (field.type === 'multiselect') return record[field.association].map((item) => item.id);
  return record[field.name] ?? '';
}

function attachViewHelpers(req, res, next) {
  const user = req.session.user || null;
  res.locals.currentUser = user;
  res.locals.resources = resources;
  res.locals.can = (resourceName, action) => Boolean(user) && can(user.role, resourceName, action);
  res.locals.formatCell = formatCell;
  res.locals.fieldValue = fieldValue;
  next();
}

module.exports = attachViewHelpers;
