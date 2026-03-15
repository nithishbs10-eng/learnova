const express = require('express');
const User = require('../models/User');
const Progress = require('../models/Progress');
const { protect } = require('../middleware/auth');

const router = express.Router();

const XP_PER_LEVEL = 100;

// POST /api/progress/complete — mark a level as done and award XP
router.post('/complete', protect, async (req, res) => {
  try {
    const { language, levelNumber, score } = req.body;
    const user = req.user;

    // Upsert progress record
    let progress = await Progress.findOne({ userId: user._id, language, levelNumber });
    if (progress && progress.completed) {
      return res.json({ message: 'Already completed', alreadyDone: true, xp: user.xp });
    }

    if (!progress) {
      progress = new Progress({ userId: user._id, language, levelNumber });
    }
    progress.completed = true;
    progress.score = score || 100;
    progress.xpEarned = XP_PER_LEVEL;
    progress.completedAt = new Date();
    await progress.save();

    // Update completedLevels on User
    const alreadyInList = user.completedLevels.some(cl => cl.language === language && cl.levelNumber === levelNumber);
    if (!alreadyInList) {
      user.completedLevels.push({ language, levelNumber });
    }

    user.xp += XP_PER_LEVEL;
    user.weeklyXp = (user.weeklyXp || 0) + XP_PER_LEVEL;
    user.updateLevel();
    await user.save();

    res.json({ xpEarned: XP_PER_LEVEL, totalXp: user.xp, level: user.level, completedLevels: user.completedLevels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/progress/:userId — get all progress for a user
router.get('/:userId', protect, async (req, res) => {
  try {
    const records = await Progress.find({ userId: req.params.userId });
    res.json({ progress: records });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
