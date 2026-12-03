
const ALL_ACTIONS = ['read', 'create', 'update', 'delete'];
const READ_ONLY = ['read'];

const CATALOG_RESOURCES = ['movies', 'movie-details', 'directors', 'genres', 'actors'];

const buildPermissions = (resourceNames, actions) =>
  Object.fromEntries(resourceNames.map((name) => [name, actions]));

const rolePermissions = {
  admin: '*', 
  editor: {
    ...buildPermissions(CATALOG_RESOURCES, ALL_ACTIONS),
    reviews: ['read', 'delete'],
  },
  user: {
    ...buildPermissions(CATALOG_RESOURCES, READ_ONLY),
    reviews: ['read', 'create'],
  },
};

function can(roleName, resourceName, action) {
  const permissions = rolePermissions[roleName];
  if (!permissions) return false;
  if (permissions === '*') return true;
  return (permissions[resourceName] || []).includes(action);
}

module.exports = { can };
