module.exports = (sequelize, DataTypes) =>
  sequelize.define('Movie', {
    title: { type: DataTypes.STRING, allowNull: false },
    releaseYear: DataTypes.INTEGER,
    durationMinutes: DataTypes.INTEGER,
  });
