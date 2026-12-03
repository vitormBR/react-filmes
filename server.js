require('dotenv').config();
const path = require('path');
const cors = require('cors');
const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24
    }
}));
const { sequelize } = require('./models');
const attachViewHelpers = require('./helpers/viewHelpers');
const errorHandler = require('./middlewares/errorHandler');
const webRoutes = require('./routes/webRoutes');
const apiRoutes = require('./routes/apiRoutes');


const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(attachViewHelpers);

app.use('/api', cors(), apiRoutes);
app.use('/', webRoutes);
app.use(errorHandler);

sequelize
  .sync()
  .then(() => app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`)))
  .catch((error) => console.error('Falha ao conectar no banco:', error));
