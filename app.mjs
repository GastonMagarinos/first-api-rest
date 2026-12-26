import express from 'express';
import movies from './movies.json' with { type: 'json' };
import crypto from 'node:crypto';
import { validateMovie, validateParcialMovie } from './schemas/movies.mjs';
const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.get('/movies', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');

  const { genre } = req.query;
  if (genre) {
    const genreMovies = movies.filter((m) =>
      m.genre.some((g) => g.toLowerCase() === genre.toLowerCase()),
    );
    return res.json(genreMovies);
  }
  res.json(movies);
});
app.post('/movies', (req, res) => {
  const result = validateMovie(req.body);
  if (result.error) {
    return res.status(400).json({ error: JSON.parse(result.error.message) });
  }
  const newMovie = {
    id: crypto.randomUUID(),
    ...result.data,
  };
  movies.push(newMovie);
  res.status(201).json(newMovie);
});
app.get('/movies/:id', (req, res) => {
  const { id } = req.params;
  const movie = movies.find((m) => m.id === id);
  if (movie) return res.json(movie);
  res.status(404).send('<h1>Movie Not Found</h1>');
});

app.patch('/movies/:id', (req, res) => {
  const result = validateParcialMovie(req.body);
  const { id } = req.params;
  if (result.error) {
    return res.status(400).json({ error: JSON.parse(result.error.message) });
  }
  const movieIndex = movies.findIndex((m) => m.id === id);
  if (movieIndex === -1) {
    res.status(404).json({ message: 'Movie not found' });
  }

  const updateMovie = {
    ...movies[movieIndex],
    ...result.data,
  };

  movies.push(updateMovie);
  res.status(201).json(updateMovie);
});

const PORT = process.env.PORT ?? 1234;

app.listen(PORT, (req, res) => {
  console.log(`server listening on port http://localhost:${PORT}`);
});
