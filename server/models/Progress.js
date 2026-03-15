const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  language: { type: String, required: true, enum: ['c', 'cpp', 'python'] },
  levelNumber: { type: Number, required: true },
  completed: { type: Boolean, default: false },
  score: { type: Number, default: 0 },
  xpEarned: { type: Number, default: 0 },
  completedAt: { type: Date }
}, { timestamps: true });

progressSchema.index({ userId: 1, language: 1, levelNumber: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
