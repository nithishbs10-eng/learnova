// ===== REWARDS MODULE =====
const Rewards = {
  async completeLevel(language, levelNumber, score) {
    try {
      const data = await api.post('/progress/complete', { language, levelNumber, score });
      
      // Update local user state including new powers
      Auth.updateUser({ 
          xp: data.totalXp, 
          level: data.level, 
          completedLevels: data.completedLevels,
          powers: data.powers 
      });

      Toast.xp(data.xpEarned);

      if (data.powerEarned) {
          setTimeout(() => Toast.show(`Power Earned: ${data.powerEarned}! ⚡`, '🎁'), 400);
      }

      if (data.level > (Auth.getUser().level || 1)) {
        setTimeout(() => Toast.levelUp(data.level), 800);
      }
      return data;
    } catch (e) {
      if (e.message && e.message.includes('Already completed')) {
        Toast.show('Level already completed! No bonus XP.', 'ℹ️');
      }
      return null;
    }
  },

  isLevelCompleted(language, levelNumber) {
    const user = Auth.getUser();
    if (!user || !user.completedLevels) return false;
    return user.completedLevels.some(cl => cl.language === language && cl.levelNumber === levelNumber);
  },

  getCompletedCount(language) {
    const user = Auth.getUser();
    if (!user || !user.completedLevels) return 0;
    return user.completedLevels.filter(cl => cl.language === language).length;
  },

  getLevelStatus(language, levelNumber) {
    if (this.isLevelCompleted(language, levelNumber)) return 'done';
    const completed = this.getCompletedCount(language);
    if (levelNumber === completed + 1) return 'active';
    if (levelNumber <= completed) return 'done';
    
    // Check if previous levels include a boss that isn't done
    const bossIndices = [33, 66, 100];
    const pendingBoss = bossIndices.find(idx => idx < levelNumber && !this.isLevelCompleted(language, idx));
    if (pendingBoss) return 'locked';

    return 'locked';
  },

  xpToNextLevel(xp) {
    const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500];
    const user = Auth.getUser();
    const level = user ? (user.level || 1) : 1;
    const current = thresholds[Math.min(level - 1, thresholds.length - 1)] || 0;
    const next = thresholds[Math.min(level, thresholds.length - 1)] || current + 500;
    return { current: xp - current, needed: next - current, pct: Math.min(100, Math.round(((xp - current) / (next - current)) * 100)) };
  }
};

window.Rewards = Rewards;
