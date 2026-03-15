const express = require('express');
const User = require('../models/User');

const router = express.Router();

// GET /api/leaderboard/global — top 50 users by total XP
router.get('/global', async (req, res) => {
  try {
    const users = await User.find()
      .select('name avatar xp level badges completedLevels streak')
      .sort({ xp: -1 })
      .limit(50);
    const board = users.map((u, i) => ({
      rank: i + 1,
      name: u.name,
      avatar: u.avatar,
      xp: u.xp,
      level: u.level,
      streak: u.streak,
      levelsCompleted: u.completedLevels.length,
      topBadge: u.badges.length > 0 ? u.badges[u.badges.length - 1].icon : null,
      _id: u._id
    }));
    res.json({ board });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/leaderboard/weekly — top 50 by weekly XP
router.get('/weekly', async (req, res) => {
  try {
    const users = await User.find()
      .select('name avatar xp weeklyXp level badges completedLevels')
      .sort({ weeklyXp: -1 })
      .limit(50);
    const board = users.map((u, i) => ({
      rank: i + 1,
      name: u.name,
      avatar: u.avatar,
      xp: u.weeklyXp || 0,
      totalXp: u.xp,
      level: u.level,
      levelsCompleted: u.completedLevels.length,
      topBadge: u.badges.length > 0 ? u.badges[u.badges.length - 1].icon : null,
      _id: u._id
    }));
    res.json({ board });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
