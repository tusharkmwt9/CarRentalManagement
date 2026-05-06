// api/index.js - Main API handler for Vercel serverless functions
const express = require('express');
const cors = require('cors');
const serverless = require('serverless-http');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running ✓', timestamp: new Date().toISOString() });
});

// Routes
app.get('/api', (req, res) => {
  res.json({
    message: 'Car Rental Management API',
    version: '1.0.0',
    endpoints: {
      customers: '/api/customers',
      cars: '/api/cars',
      reservations: '/api/reservations',
      payments: '/api/payments',
      invoices: '/api/invoices',
      auth: '/api/auth'
    }
  });
});

// Import routes
try {
  const customerRoutes = require('../backend/routes/customers');
  const carRoutes = require('../backend/routes/cars');
  const reservationRoutes = require('../backend/routes/reservations');
  const paymentRoutes = require('../backend/routes/payments');
  const invoiceRoutes = require('../backend/routes/invoices');
  const authRoutes = require('../backend/routes/auth');

  app.use('/api/customers', customerRoutes);
  app.use('/api/cars', carRoutes);
  app.use('/api/reservations', reservationRoutes);
  app.use('/api/payments', paymentRoutes);
  app.use('/api/invoices', invoiceRoutes);
  app.use('/api/auth', authRoutes);
} catch (error) {
  console.error('Error loading routes:', error);
}

// Error handling
app.use((err, req, res, next) => {
  console.error('API Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.path
  });
});

// Export for Vercel serverless
module.exports = serverless(app);
