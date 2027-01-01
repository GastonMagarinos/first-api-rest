import express from 'express';
import { moviesRouter } from './routes/router.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.use('/movies', moviesRouter);

const PORT = process.env.PORT ?? 1234;

app.listen(PORT, (req, res) => {
  console.log(`server listening on port http://localhost:${PORT}`);
});
