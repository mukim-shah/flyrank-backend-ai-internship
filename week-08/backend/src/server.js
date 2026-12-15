require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const prisma = require('./config/db');
const authRoutes = require('./modules/auth/auth.routes');
const widgetRoutes = require('./modules/widgets/widget.routes');
const submissionRoutes = require('./modules/submissions/submission.routes');
const analyticsRoutes = require('./modules/analytics/analytics.routes');

const app = express();
app.set('trust proxy', 1);

const allowedOrigins = (process.env.ALLOWED_ORIGINS || process.env.FRONTEND_URL || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5500,http://127.0.0.1:5500')
  .split(',').map(value => value.trim()).filter(Boolean);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const corsOptions = {
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600
};
// Public widget/config/submission endpoints are intentionally embeddable on any customer origin.
// Private dashboard APIs remain restricted to the configured dashboard origins.
app.use((req, res, next) => {
  const isPublicEmbedRequest = req.path.startsWith('/api/public/') || req.path.startsWith('/widget');
  if (isPublicEmbedRequest) return cors({ ...corsOptions, origin: '*' })(req, res, next);
  return cors({
    ...corsOptions,
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    }
  })(req, res, next);
});
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.json({ status: 'ok', database: 'connected', service: 'FlyRank Capstone API' });
  } catch {
    return res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

// The public embed asset is versioned by query parameter and served cross-origin.
app.get('/widget.js', (req, res) => {
  const version = String(req.query.v || '1');
  if (!/^[0-9]+$/.test(version)) return res.status(400).type('text').send('Invalid widget version');
  res.set({
    'Content-Type': 'application/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=86400, immutable',
    'Access-Control-Allow-Origin': '*'
  });
  return res.sendFile(path.join(__dirname, '../../customer-site/widget.js'));
});
app.get('/widget.v:version.js', (req, res) => {
  res.set({
    'Content-Type': 'application/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Access-Control-Allow-Origin': '*'
  });
  return res.sendFile(path.join(__dirname, '../../customer-site/widget.js'));
});

app.use('/api/auth', authRoutes);
app.use('/api/widgets', widgetRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/public/submissions', submissionRoutes);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((error, req, res, next) => {
  if (error.message && error.message.includes('not allowed by CORS')) {
    return res.status(403).json({ error: 'Origin not allowed by CORS' });
  }
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Request body too large' });
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Capstone API running at http://localhost:${port}`));
}
module.exports = app;
