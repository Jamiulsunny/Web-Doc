import express from 'express';
import http from 'http';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { connectDatabase } from './config/database';
import authRoutes from './routes/authRoutes';
import gameRoutes from './routes/gameRoutes';
import { initializeSocketServer } from './socket';

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'spacetype-backend', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/game', gameRoutes);

initializeSocketServer(server);

async function bootstrap() {
  try {
    await connectDatabase();
  } catch {
    console.warn('[Startup] Running without active MongoDB connection. Configure MONGODB_URI for persistence.');
  }
  server.listen(env.PORT, () => {
    console.log(`[SpaceType Backend] Running on http://localhost:${env.PORT}`);
  });
}

bootstrap();
