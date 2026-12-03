const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const modelNames = ['Role', 'User', 'Genre', 'Director', 'Actor', 'Movie', 'MovieDetail', 'Review'];
const models = {};
modelNames.forEach((name) => {
  models[name] = require(`./${name}`)(sequelize, DataTypes);
});

const { Role, User, Genre, Director, Actor, Movie, MovieDetail, Review } = models;

// 1-N: um papel possui vários usuários
Role.hasMany(User, { foreignKey: { name: 'roleId', allowNull: false } });
User.belongsTo(Role, { foreignKey: 'roleId' });

// 1-N: um diretor dirige vários filmes
Director.hasMany(Movie, { foreignKey: 'directorId' });
Movie.belongsTo(Director, { foreignKey: 'directorId' });

// 1-1: um filme possui um único registro de detalhes
Movie.hasOne(MovieDetail, { foreignKey: { name: 'movieId', allowNull: false, unique: true }, onDelete: 'CASCADE' });
MovieDetail.belongsTo(Movie, { foreignKey: 'movieId' });

// N-N: filmes <-> gêneros
Movie.belongsToMany(Genre, { through: 'MovieGenres', as: 'genres', foreignKey: 'movieId' });
Genre.belongsToMany(Movie, { through: 'MovieGenres', as: 'movies', foreignKey: 'genreId' });

// N-N: filmes <-> atores
Movie.belongsToMany(Actor, { through: 'MovieActors', as: 'actors', foreignKey: 'movieId' });
Actor.belongsToMany(Movie, { through: 'MovieActors', as: 'movies', foreignKey: 'actorId' });

// 1-N: avaliações de filmes feitas por usuários
Movie.hasMany(Review, { foreignKey: { name: 'movieId', allowNull: false }, onDelete: 'CASCADE' });
Review.belongsTo(Movie, { foreignKey: 'movieId' });
User.hasMany(Review, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, ...models };
