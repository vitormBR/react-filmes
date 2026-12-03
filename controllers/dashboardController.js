const models = require('../models');
const resources = require('../config/resources');
const { can } = require('../config/permissions');

async function showDashboard(req, res) {
  const cards = [];
  for (const [resourceName, resource] of Object.entries(resources)) {
    if (can(req.session.user.role, resourceName, 'read')) {
      cards.push({ resourceName, label: resource.label, total: await models[resource.model].count() });
    }
  }
  res.render('dashboard', { cards });
}

module.exports = { showDashboard };
