const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { Movie } = require('../models');

const router = express.Router();

router.get('/movies', asyncHandler(async (req, res) => {
  const movies = await Movie.findAll({ include: ['Director', 'genres', 'actors'], order: [['title', 'ASC']] });
  res.json(movies);
}));

module.exports = router;
