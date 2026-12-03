module.exports = (sequelize, DataTypes) =>
  sequelize.define('Actor', {
    name: { type: DataTypes.STRING, allowNull: false },
    birthDate: DataTypes.DATEONLY,
  });
