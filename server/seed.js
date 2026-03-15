require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const FAKE_USERS = [
  { name: 'AlphaCode', avatar: '🦊', xp: 1850, streak: 12, levels: [{ l:'c',n:[1,2,3,4,5,6,7]},{ l:'cpp',n:[1,2,3]},{ l:'python',n:[1,2]}] },
  { name: 'JavaJumper', avatar: '🐉', xp: 1620, streak: 8, levels: [{ l:'c',n:[1,2,3,4,5,6]},{ l:'python',n:[1,2,3]}] },
  { name: 'NeonByte', avatar: '⚡', xp: 1400, streak: 5, levels: [{ l:'c',n:[1,2,3,4,5]},{ l:'cpp',n:[1,2]}] },
  { name: 'PixelCrafter', avatar: '🎮', xp: 1200, streak: 7, levels: [{ l:'python',n:[1,2,3,4,5]},{ l:'c',n:[1,2,3]}] },
  { name: 'DataDragon', avatar: '🛸', xp: 1050, streak: 4, levels: [{ l:'c',n:[1,2,3,4]},{ l:'python',n:[1,2]}] },
  { name: 'ByteBlaster', avatar: '🔥', xp: 900, streak: 3, levels: [{ l:'cpp',n:[1,2,3,4]},{ l:'c',n:[1,2]}] },
  { name: 'CRocket', avatar: '🚀', xp: 750, streak: 2, levels: [{ l:'c',n:[1,2,3]},{ l:'python',n:[1]}] },
  { name: 'LoopLord', avatar: '💎', xp: 600, streak: 6, levels: [{ l:'c',n:[1,2,3]},{ l:'cpp',n:[1]}] },
  { name: 'ScriptStar', avatar: '⭐', xp: 500, streak: 1, levels: [{ l:'python',n:[1,2]}] },
  { name: 'PyConda', avatar: '🐍', xp: 400, streak: 3, levels: [{ l:'python',n:[1,2,3]}] },
  { name: 'ZenCoder', avatar: '🧙‍♂️', xp: 320, streak: 2, levels: [{ l:'c',n:[1,2]}] },
  { name: 'CyberX', avatar: '🤖', xp: 250, streak: 1, levels: [{ l:'cpp',n:[1,2]}] },
  { name: 'BitHunter', avatar: '🦁', xp: 180, streak: 1, levels: [{ l:'c',n:[1]}] },
  { name: 'CodeNewbie', avatar: '🌟', xp: 100, streak: 0, levels: [{ l:'python',n:[1]}] },
  { name: 'DebugKing', avatar: '🔬', xp: 80, streak: 0, levels: [{ l:'c',n:[1]}] },
];

const BADGES = [
  { id: 'first_level', name: 'First Step', icon: '🥇' },
  { id: 'five_levels', name: 'Rising Coder', icon: '🎖' },
  { id: 'ten_levels', name: 'Code Warrior', icon: '⚔️' },
  { id: 'streak_3', name: '3-Day Streak', icon: '🔥' },
  { id: 'streak_7', name: 'Week Warrior', icon: '💎' },
  { id: 'xp_500', name: 'XP Hunter', icon: '⭐' },
  { id: 'xp_1000', name: 'XP Master', icon: '🏆' },
];

function getBadgesForUser(xp, totalLevels, streak) {
  const badges = [];
  if (totalLevels >= 1) badges.push(BADGES[0]);
  if (totalLevels >= 5) badges.push(BADGES[1]);
  if (totalLevels >= 10) badges.push(BADGES[2]);
  if (streak >= 3) badges.push(BADGES[3]);
  if (streak >= 7) badges.push(BADGES[4]);
  if (xp >= 500) badges.push(BADGES[5]);
  if (xp >= 1000) badges.push(BADGES[6]);
  return badges;
}

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/learnova');
  console.log('Connected to MongoDB');

  // Remove existing seed users
  await User.deleteMany({ email: { $regex: /@learnova-seed\.com$/ } });

  const pwHash = await bcrypt.hash('seed_pass_123', 12);

  for (const u of FAKE_USERS) {
    const completedLevels = [];
    u.levels.forEach(({ l, n }) => n.forEach(num => completedLevels.push({ language: l, levelNumber: num, completedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) })));
    const totalLevels = completedLevels.length;
    const badges = getBadgesForUser(u.xp, totalLevels, u.streak);

    const newUser = new User({
      name: u.name,
      email: u.name.toLowerCase() + '@learnova-seed.com',
      passwordHash: pwHash,
      avatar: u.avatar,
      xp: u.xp,
      weeklyXp: Math.floor(u.xp * 0.3),
      streak: u.streak,
      badges,
      completedLevels,
    });
    newUser.updateLevel();
    await newUser.save();
    console.log(`✅ Seeded: ${u.name} (${u.xp} XP)`);
  }

  console.log('\n🎉 Seeding complete! 15 players added to the leaderboard.');
  process.exit(0);
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
