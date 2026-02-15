const express = require("express");
const router = express.Router();
const movies = require("../movies_metadata.json");

// GET all movies
router.get("/", (req, res) => {
  const formattedMovies = movies.map(movie => ({
    id: movie.id,
    title: movie.title,
    tagline: movie.tagline,
    vote_average: Number(movie.vote_average).toFixed(1)
  }));

  res.json(formattedMovies);
});

// GET single movie by ID
router.get("/:id", (req, res) => {
  const movie = movies.find(m => String(m.id) === req.params.id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
});

module.exports = router;
