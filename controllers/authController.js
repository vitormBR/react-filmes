const bcrypt = require('bcryptjs');
const { User, Role } = require('../models');

const showLogin = (req, res) => res.render('login', { error: null });
const showRegister = (req, res) => res.render('register', { error: null });

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email }, include: Role });
  const passwordIsValid = user && (await bcrypt.compare(password, user.password));

  if (!passwordIsValid) {
    return res.status(401).render('login', { error: 'E-mail ou senha inválidos.' });
  }
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.Role.name };
  res.redirect('/');
}

async function register(req, res) {
  const { name, email, password } = req.body;
  try {
    const defaultRole = await Role.findOne({ where: { name: 'user' } });
    await User.create({ name, email, password, roleId: defaultRole.id });
    res.redirect('/login');
  } catch (error) {
    const message = error.errors ? error.errors.map((item) => item.message).join(' | ') : 'Erro ao cadastrar.';
    res.status(400).render('register', { error: message });
  }
}

const logout = (req, res) => req.session.destroy(() => res.redirect('/login'));

module.exports = { showLogin, showRegister, login, register, logout };
