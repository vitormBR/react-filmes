function errorHandler(error, req, res, next) {
  console.error(error);
  const status = error.status || 500;
  let message = status === 500 ? 'Ocorreu um erro inesperado.' : error.message;

  if (['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(error.name)) {
    message = error.errors.map((item) => item.message).join(' | ');
  } else if (error.name === 'SequelizeForeignKeyConstraintError') {
    message = 'Não foi possível concluir: existem registros relacionados.';
  }

  res.status(status).render('error', { status, message });
}

module.exports = errorHandler;
