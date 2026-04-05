import express from 'express';
import cors from 'cors';
import { getJwtSecret } from './config/env.js';

import authRoutes from './routes/auth.routes.js';
import aiRoutes from './routes/ai.routes.js';
import { requireAuth } from './middleware/auth.js';
import * as aiController from './controllers/ai.controller.js';

getJwtSecret();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api', aiRoutes);
app.post('/generate-resume', requireAuth, aiController.generateResume);
app.post('/generate-cover-letter', requireAuth, aiController.generateCoverLetter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
