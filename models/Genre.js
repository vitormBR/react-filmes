module.exports = (sequelize, DataTypes) =>
  sequelize.define('Genre', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
  });
