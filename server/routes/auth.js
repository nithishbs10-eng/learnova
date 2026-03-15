const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields required' });
    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });

    res.status(201).json({
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, xp: user.xp, level: user.level, streak: user.streak, avatar: user.avatar, badges: user.badges }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ message: 'Invalid credentials' });

    // Update streak
    const now = new Date();
    const last = new Date(user.lastLogin);
    const dayDiff = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    if (dayDiff === 1) user.streak += 1;
    else if (dayDiff > 1) user.streak = 1;
    user.lastLogin = now;
    await user.save();

    res.json({
      token: generateToken(user._id),
      user: { _id: user._id, name: user.name, email: user.email, xp: user.xp, level: user.level, streak: user.streak, avatar: user.avatar, badges: user.badges, completedLevels: user.completedLevels }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
