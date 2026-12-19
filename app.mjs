import express from 'express';
const app = express();

const PORT = process.env.PORT ?? 1234;
app.disable('x-powered-by');
app.use(express.json());

app.listen(PORT, (req, res) => {
  console.log(`server listening on port http://localhost:${PORT}`);
});
