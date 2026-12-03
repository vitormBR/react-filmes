module.exports = (sequelize, DataTypes) =>
  sequelize.define('Director', {
    name: { type: DataTypes.STRING, allowNull: false },
    nationality: DataTypes.STRING,
    birthDate: DataTypes.DATEONLY,
  });
