const models = require('../models');

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const getModel = (resource) => models[resource.model];

const getIncludes = (resource) =>
  resource.fields.filter((field) => field.association).map((field) => ({ association: field.association }));

async function loadSelectOptions(resource) {
  const options = {};
  for (const field of resource.fields.filter((item) => item.options)) {
    options[field.name] = await models[field.options.model].findAll({ order: [[field.options.labelField, 'ASC']] });
  }
  return options;
}

// Converte o corpo do formulário em valores do model (ignora N-N e senha vazia).
function extractValues(resource, body) {
  const values = {};
  resource.fields.forEach((field) => {
    if (field.type === 'multiselect') return;
    if (field.type === 'password' && !body[field.name]) return;
    values[field.name] = body[field.name] === '' ? null : body[field.name];
  });
  return values;
}

// Atualiza associações N-N (ex.: record.setGenres([1, 2])).
async function syncManyToMany(resource, record, body) {
  for (const field of resource.fields.filter((item) => item.type === 'multiselect')) {
    const selectedIds = [].concat(body[field.name] || []);
    await record[`set${capitalize(field.association)}`](selectedIds);
  }
}

const notFound = () => Object.assign(new Error('Registro não encontrado.'), { status: 404 });

async function list(req, res) {
  const { resource } = res.locals;
  const records = await getModel(resource).findAll({ include: getIncludes(resource), order: [['id', 'ASC']] });
  res.render('crud/list', { records });
}

async function showCreateForm(req, res) {
  const options = await loadSelectOptions(res.locals.resource);
  res.render('crud/form', { record: null, options });
}

async function create(req, res) {
  const { resource } = res.locals;
  const record = await getModel(resource).create(extractValues(resource, req.body));
  await syncManyToMany(resource, record, req.body);
  res.redirect(`/${res.locals.resourceName}`);
}

async function showEditForm(req, res, next) {
  const { resource } = res.locals;
  const record = await getModel(resource).findByPk(req.params.id, { include: getIncludes(resource) });
  if (!record) return next(notFound());
  const options = await loadSelectOptions(resource);
  res.render('crud/form', { record, options });
}

async function update(req, res, next) {
  const { resource } = res.locals;
  const record = await getModel(resource).findByPk(req.params.id);
  if (!record) return next(notFound());
  await record.update(extractValues(resource, req.body));
  await syncManyToMany(resource, record, req.body);
  res.redirect(`/${res.locals.resourceName}`);
}

async function remove(req, res) {
  await getModel(res.locals.resource).destroy({ where: { id: req.params.id } });
  res.redirect(`/${res.locals.resourceName}`);
}

module.exports = { list, showCreateForm, create, showEditForm, update, remove };
