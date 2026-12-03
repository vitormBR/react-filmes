module.exports = (sequelize, DataTypes) =>
  sequelize.define('MovieDetail', {
    synopsis: DataTypes.TEXT,
    budget: DataTypes.BIGINT,
    trailerUrl: DataTypes.STRING,
  });
