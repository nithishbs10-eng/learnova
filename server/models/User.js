const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  avatar: { type: String, default: '🧑‍💻' },
  bio: { type: String, default: '' },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  powers: {
    timeFreeze: { type: Number, default: 0 },
    hintVision: { type: Number, default: 0 },
    doubleXp: { type: Number, default: 0 }
  },
  lastLogin: { type: Date, default: Date.now },
  weeklyXp: { type: Number, default: 0 },
  weeklyXpReset: { type: Date, default: Date.now },
  badges: [{ 
    id: String, 
    name: String, 
    icon: String, 
    earnedAt: { type: Date, default: Date.now } 
  }],
  completedLevels: [{
    language: String,
    levelNumber: Number,
    completedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// XP level thresholds
userSchema.methods.updateLevel = function() {
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500, 6600, 7800, 9100, 10500, 12000, 13600, 15300, 17100, 19000, 21000, 23100, 25300, 27600, 30000];
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (this.xp >= thresholds[i]) {
      this.level = i + 1;
      break;
    }
  }
};

module.exports = mongoose.model('User', userSchema);
