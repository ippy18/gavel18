import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import toolsRouter from './routes/tools.js';

const app = express();
const PORT = process.env.PORT || 8787;

app.use(helmet());
app.use(
  cors({
    origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(','),
    credentials: true,
  })
);
app.use(express.json({ limit: '256kb' }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'gavel-server', provider: process.env.AI_PROVIDER || 'openai' });
});

const toolLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Rate limit exceeded. Slow down, delegate.' },
});

app.use('/api/tools', toolLimiter, toolsRouter);

// 404
app.use((req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

// Error handler
app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error('[gavel]', err);
  const msg = process.env.NODE_ENV === 'production' ? 'Server error' : err.message;
  res.status(500).json({ ok: false, error: msg });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`\n  GAVEL server listening on http://localhost:${PORT}\n`);
  });
}

export default app;

