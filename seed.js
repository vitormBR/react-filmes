require('dotenv').config();
const { sequelize, Role, User, Genre } = require('./models');

async function seed() {
  await sequelize.sync();

  const roleDescriptions = {
    admin: 'Acesso total ao sistema',
    editor: 'Gerencia o catálogo de filmes',
    user: 'Consulta o catálogo e cria avaliações',
  };
  const roles = {};
  for (const [name, description] of Object.entries(roleDescriptions)) {
    [roles[name]] = await Role.findOrCreate({ where: { name }, defaults: { description } });
  }

  await User.findOrCreate({
    where: { email: 'admin@cinemanager.com' },
    defaults: { name: 'Administrador', password: 'admin123', roleId: roles.admin.id },
  });

  for (const name of ['Ação', 'Comédia', 'Drama', 'Ficção Científica', 'Terror', 'Animação']) {
    await Genre.findOrCreate({ where: { name } });
  }

  console.log('Seed concluído. Login: admin@cinemanager.com / admin123');
  await sequelize.close();
}

seed();
