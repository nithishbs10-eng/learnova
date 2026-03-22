require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const authRoutes = require('./routes/auth');
const levelRoutes = require('./routes/levels');
const leaderboardRoutes = require('./routes/leaderboard');

const app = express();

app.use(cors());
app.use(express.json());

// Serve static frontend from build folder
const buildPath = path.join(__dirname, '../frontend/build');
app.use(express.static(buildPath));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/levels', levelRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

// SPA fallback for frontend routing
app.get('*', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/learnova';

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected');
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on ${port}`));
  })
  .catch(err => console.error('Mongo error', err));

