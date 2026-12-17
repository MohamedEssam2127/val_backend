import cors from 'cors';
import express from 'express';
import connectDatabase from './config/database.js';
import memoryRoutes from './routes/memoryRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

const app = express();

async function ensureDatabaseConnection(_req, _res, next) {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
}

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Server is working' });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/memories', ensureDatabaseConnection, memoryRoutes);
app.use('/api/todos', ensureDatabaseConnection, todoRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, _req, res, _next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid resource ID' });
  }

  if (error.name === 'MulterError') {
    return res.status(400).json({ message: error.message });
  }

  if (error.status) {
    return res.status(error.status).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: 'Internal server error' });
});

export default app;
