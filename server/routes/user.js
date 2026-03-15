const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const BADGE_DEFS = [
  { id: 'first_level', name: 'First Step', icon: '🥇', condition: (u) => u.completedLevels.length >= 1 },
  { id: 'five_levels', name: 'Rising Coder', icon: '🎖', condition: (u) => u.completedLevels.length >= 5 },
  { id: 'ten_levels', name: 'Code Warrior', icon: '⚔️', condition: (u) => u.completedLevels.length >= 10 },
  { id: 'streak_3', name: '3-Day Streak', icon: '🔥', condition: (u) => u.streak >= 3 },
  { id: 'streak_7', name: 'Week Warrior', icon: '💎', condition: (u) => u.streak >= 7 },
  { id: 'xp_500', name: 'XP Hunter', icon: '⭐', condition: (u) => u.xp >= 500 },
  { id: 'xp_1000', name: 'XP Master', icon: '🏆', condition: (u) => u.xp >= 1000 },
];

const checkAndAwardBadges = async (user) => {
  const existingIds = user.badges.map(b => b.id);
  const newBadges = [];
  for (const def of BADGE_DEFS) {
    if (!existingIds.includes(def.id) && def.condition(user)) {
      user.badges.push({ id: def.id, name: def.name, icon: def.icon });
      newBadges.push({ id: def.id, name: def.name, icon: def.icon });
    }
  }
  return newBadges;
};

// GET /api/user/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/user/:id - Update profile
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, bio, avatar } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (avatar) user.avatar = avatar;
    await user.save();
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/user/xp - Add XP
router.post('/xp', protect, async (req, res) => {
  try {
    const { amount } = req.body;
    const user = req.user;
    user.xp += amount;
    user.weeklyXp = (user.weeklyXp || 0) + amount;
    user.updateLevel();
    const newBadges = await checkAndAwardBadges(user);
    await user.save();
    res.json({ xp: user.xp, level: user.level, newBadges });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
