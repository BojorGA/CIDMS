const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./src/routes/authRoutes');
const caseRoutes = require('./src/routes/caseRoutes');
const dealRoutes = require('./src/routes/dealRoutes'); // ✅ ADD THIS LINE
const incidentRoutes = require('./src/routes/incidentRoutes'); // ✅ ADD THIS LINE

app.use('/api/auth', authRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/deals', dealRoutes); // ✅ ADD THIS LINE - REGISTER DEAL ROUTES
app.use('/api/incidents', incidentRoutes); // ✅ ADD THIS LINE - REGISTER INCIDENT ROUTES

// Test route
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'API is working!',
    routes: {
      auth: '/api/auth',
      cases: '/api/cases',
      deals: '/api/deals',
      incidents: '/api/incidents'
    }
  });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crm_db')
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`📋 Routes registered:`);
  console.log(`   - Auth: http://localhost:${PORT}/api/auth`);
  console.log(`   - Cases: http://localhost:${PORT}/api/cases`);
  console.log(`   - Deals: http://localhost:${PORT}/api/deals`);
  console.log(`   - Incidents: http://localhost:${PORT}/api/incidents`);
});