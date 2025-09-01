import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import connectDB from './db/connection.js';
import authRoutes from './routes/auth.js';
import User from './db/models/User.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware

// CORS — strict in production, permissive in development
const dev = (process.env.NODE_ENV || 'development') !== 'production';
const DEFAULT_ALLOWED = [
  'http://localhost:19006', // Expo web default
  'http://localhost:3000',
  'http://127.0.0.1:19006',
  'http://127.0.0.1:3000',
  'http://192.168.0.0/16', // pattern-like reminder; dynamic IPs handled below
];

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  const origin = req.headers.origin;
  if (dev) {
    res.header('Access-Control-Allow-Origin', origin || '*');
  } else if (origin && (ALLOWED_ORIGINS.includes(origin))) {
    res.header('Access-Control-Allow-Origin', origin);
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// Routes
app.get('/', (_req, res) => res.json({ 
  status: 'ok', 
  message: 'Study Genius AI Backend is running!',
  timestamp: new Date().toISOString()
}));

// Health check route
app.get('/api/health', (_req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    port: PORT
  });
});

// Test database route
app.get('/api/test-db', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const allUsers = await User.find({}).select('email name createdAt').limit(10);
    
    res.json({
      success: true,
      message: 'Database connected successfully',
      userCount,
      users: allUsers,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database error',
      error: error.message
    });
  }
});

// Auth routes
app.use('/api/auth', authRoutes);

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'API endpoint not found',
    path: req.originalUrl
  });
});

// General 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server
(async () => { 
  try {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
      console.log('════════════════════════════════════════');
      console.log('🚀 Study Genius AI Backend Server');
      console.log('════════════════════════════════════════');
      console.log(`✅ Port: http://localhost:${PORT}`);
      console.log(`✅ Health: http://localhost:${PORT}/api/health`);
      console.log(`✅ DB Test: http://localhost:${PORT}/api/test-db`);
      console.log(`✅ Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('════════════════════════════════════════');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
})();