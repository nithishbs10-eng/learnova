// ===== GAME ENGINE =====
const Game = {
  currentQuestions: [],
  currentIdx: 0,
  score: 0,
  timer: null,
  isPaused: false,
  activePowers: new Set(),
  isBoss: false,
  currentLevelData: null,
  onComplete: null,
  usedQuestionIndices: new Set(), // Track used questions across session

  // Fisher-Yates shuffle
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  // Pick unique questions from bank, avoiding repeats
  pickQuestions(questions, count) {
    // Filter out previously used questions
    const available = questions.filter((_, i) => !this.usedQuestionIndices.has(i));
    
    // If we've used most questions, reset the tracker
    if (available.length < count) {
      this.usedQuestionIndices.clear();
      return this.shuffle(questions).slice(0, count);
    }
    
    // Shuffle available and pick
    const shuffled = this.shuffle(available);
    const picked = shuffled.slice(0, count);
    
    // Mark these as used
    picked.forEach(pq => {
      const idx = questions.indexOf(pq);
      if (idx !== -1) this.usedQuestionIndices.add(idx);
    });
    
    return picked;
  },

  // ---- QUIZ MODE ----
  startQuiz(container, questions, onComplete, levelData) {
    this.currentLevelData = levelData || {};
    this.isBoss = !!this.currentLevelData.isBoss;
    this.currentQuestions = this.isBoss ? questions : this.pickQuestions(questions, 10);
    this.currentIdx = 0;
    this.score = 0;
    this.onComplete = onComplete;

    if (this.isBoss) {
      document.body.classList.add('boss-battle-active');
      if (window.NPC && NPC.setBossMode) NPC.setBossMode(true);
    }

    this.renderQuestion(container);
  },

  renderQuestion(container) {
    const q = this.currentQuestions[this.currentIdx];
    const total = this.currentQuestions.length;
    const progressPct = ((this.currentIdx) / total) * 100;
    container.innerHTML = `
      <div class="fade-in">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <span class="badge badge-blue">Question ${this.currentIdx + 1} / ${total}</span>
          <span>
            ${this.getPowerCount('doubleXp') > 0 ? '<span class="badge badge-yellow">✨ 2x XP ACTIVE</span>' : ''}
            <span style="color:var(--neon-yellow);font-weight:700">Score: ${this.score}/${this.currentIdx}</span>
          </span>
        </div>
        <div class="progress-bar" style="height:4px;margin-bottom:20px">
          <div class="progress-fill" style="width:${progressPct}%;transition:width 0.5s ease"></div>
        </div>
        <div style="font-size:1.15rem;font-weight:600;margin-bottom:24px;line-height:1.5">${q.q}</div>
        <div id="quizOptions">
          ${q.opts.map((opt, i) => `<button class="quiz-option" data-idx="${i}">${opt.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</button>`).join('')}
        </div>
        <div id="powerControls" style="margin-top:20px; display:flex; gap:10px;">
           <button class="btn btn-ghost" onclick="Game.usePower('hintVision')" id="btnHintVision" style="font-size:0.8rem">🔎 Hint Vision (Available: ${this.getPowerCount('hintVision')})</button>
        </div>
        <div id="quizFeedback" style="margin-top:16px;min-height:44px"></div>
      </div>`;

    container.querySelector('#quizOptions').onclick = (e) => {
      const btn = e.target.closest('.quiz-option');
      if (!btn || btn.disabled) return;
      this.checkAnswer(btn, parseInt(btn.dataset.idx), q.ans, container);
    };
  },

  checkAnswer(btn, selected, correct, container) {
    const allBtns = container.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.disabled = true);
    const isCorrect = selected === correct;
    if (isCorrect) { 
      btn.classList.add('correct'); 
      this.score++; 
      if (window.Timeline) Timeline.updateStability(5);
    }
    else { 
      btn.classList.add('wrong'); 
      allBtns[correct].classList.add('correct');
      if (window.Timeline) Timeline.updateStability(-15);
      // Story Mode: NPC Hint
      if (window.NPC && this.currentQuestions[this.currentIdx].hint) {
        NPC.showHint(this.currentQuestions[this.currentIdx].hint);
      } else if (window.NPC) {
        NPC.speak("Don't give up! Every mistake is a stepping stone to mastery.", 'warning');
      }
    }
    container.querySelector('#quizFeedback').innerHTML =
      `<div style="color:${isCorrect ? 'var(--neon-green)' : 'var(--neon-pink)'};font-weight:600">${isCorrect ? '✅ Correct!' : '❌ Wrong! The answer was: ' + this.currentQuestions[this.currentIdx].opts[correct]}</div>`;

    setTimeout(() => {
      this.currentIdx++;
      if (this.currentIdx < this.currentQuestions.length) {
        this.renderQuestion(container);
      } else {
        if (this.isBoss && this.currentLevelData.finalPuzzle) {
          this.renderFinalPuzzle(container);
        } else {
          this.showResults(container);
        }
      }
    }, 1500);
  },

  showResults(container, isFailed = false) {
    if (this.isBoss) {
      document.body.classList.remove('boss-battle-active');
      if (window.NPC && NPC.setBossMode) NPC.setBossMode(false);
    }
    const total = this.currentQuestions.length + (this.isBoss ? 1 : 0);
    const pct = isFailed ? 0 : Math.round((this.score / total) * 100);
    const msg = isFailed ? '💥 Stability Collapse! Chapter Locked.' : (pct >= 75 ? '🎉 Chapter Mastered! Next Map Unlocked!' : '📚 Keep practicing!');
    const passed = pct >= 80 && !isFailed;
    container.innerHTML = `
      <div class="fade-in" style="text-align:center;padding:32px 0">
        <div style="font-size:3.5rem;margin-bottom:16px">${pct >= 75 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div>
        <h2 class="gradient-text" style="font-size:2rem;margin-bottom:8px">${pct}%</h2>
        <p style="color:var(--text-muted);margin-bottom:24px">${msg}</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <span class="badge badge-green">✅ ${this.score} Correct</span>
          <span class="badge badge-blue">📝 ${total - this.score} Wrong</span>
        </div>
        <div id="quizActions" style="margin-top:28px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"></div>
      </div>`;
    if (this.onComplete) this.onComplete(passed, pct, this.score, total);
  },

  // ---- SPEED CHALLENGE ----
  startSpeedChallenge(container, questions, onComplete, levelData) {
    this.currentLevelData = levelData || {};
    this.isBoss = !!this.currentLevelData.isBoss;
    this.currentQuestions = this.isBoss ? questions : this.pickQuestions(questions, 10);
    this.currentIdx = 0;
    this.score = 0;
    this.onComplete = onComplete;

    if (this.isBoss) {
      document.body.classList.add('boss-battle-active');
      if (window.NPC && NPC.setBossMode) NPC.setBossMode(true);
    }

    let timeLeft = 15;
    const updateHeader = () => {
      container.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <span class="badge badge-purple">⚡ Speed Challenge</span>
            <span id="speedTimer" style="font-size:1.5rem;font-weight:800;color:var(--neon-yellow)">⏱ ${timeLeft}s</span>
          </div>
          <div class="progress-bar" style="height:4px;margin-bottom:16px">
            <div class="progress-fill" id="speedProgress" style="width:100%;transition:width 1s linear;background:linear-gradient(90deg, var(--neon-yellow), var(--neon-pink))"></div>
          </div>
          <div id="speedQ"></div>
          <div id="speedPowers" style="margin-top:20px; display:flex; gap:10px;">
             <button class="btn btn-ghost" onclick="Game.usePower('timeFreeze')" id="btnTimeFreeze" style="font-size:0.8rem">⏳ Time Freeze (Available: ${this.getPowerCount('timeFreeze')})</button>
          </div>
        </div>`;
    };
    updateHeader();

    const renderSpeedQ = () => {
      const q = this.currentQuestions[this.currentIdx];
      if (!q) { clearInterval(this.timer); this.showResults(container); return; }
      timeLeft = 15; // Reset timer for each question
      document.getElementById('speedQ').innerHTML = `
        <div style="font-size:1.05rem;font-weight:600;margin-bottom:16px" class="fade-in">${q.q}</div>
        <div id="speedOptions">
          ${q.opts.map((o, i) => `<button class="quiz-option" style="padding:10px 16px" data-idx="${i}">${o.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</button>`).join('')}
        </div>`;

      document.getElementById('speedOptions').onclick = (e) => {
        const btn = e.target.closest('.quiz-option');
        if (!btn) return;
        this.speedAnswer(parseInt(btn.dataset.idx), q.ans);
      };
    };

    this.timer = setInterval(() => {
      if (this.isPaused) return;
      timeLeft--;
      const el = document.getElementById('speedTimer');
      const bar = document.getElementById('speedProgress');
      if (el) {
        el.textContent = `⏱ ${timeLeft}s`;
        el.style.color = timeLeft <= 5 ? 'var(--neon-pink)' : 'var(--neon-yellow)';
      }
      if (bar) bar.style.width = `${(timeLeft / 15) * 100}%`;
      
      if (timeLeft <= 0) {
        // Move to next question or end if out of time
        this.currentIdx++;
        if (this.currentIdx < this.currentQuestions.length) {
          renderSpeedQ();
        } else {
          clearInterval(this.timer);
          this.showResults(container);
        }
      }
    }, 1000);

    this.speedRender = renderSpeedQ;
    renderSpeedQ();
  },

  speedAnswer(selected, correct) {
    if (this.isPaused) this.resumeTimer(); // In case they answer during freeze
    if (selected === correct) {
      this.score++;
      if (window.Timeline) Timeline.updateStability(5);
    } else {
      if (window.Timeline) Timeline.updateStability(-10);
    }
    this.currentIdx++;
    if (this.speedRender) this.speedRender();
  },

  renderFinalPuzzle(container) {
    const p = this.currentLevelData.finalPuzzle;
    if (!p) return;
    let timeLeft = p.timer || 30;

    container.innerHTML = `
      <div class="card card-glow boss-puzzle-card fade-in" style="border-color:var(--neon-pink)">
        <h2 style="color:var(--neon-pink);margin-bottom:10px">⚠️ FINAL STABILIZATION</h2>
        <p style="margin-bottom:20px">${p.q}</p>
        <div class="code-block" style="margin-bottom:20px">${p.code}</div>
        <div id="puzzleOptions" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
           ${p.opts.map((opt, i) => `<button class="quiz-option" onclick="Game.checkPuzzle(${i}, ${p.ans}, document.getElementById('gameTarget'))">${opt}</button>`).join('')}
        </div>
        <div style="margin-top:20px; text-align:center">
          <div class="stat-label">Time Remaining</div>
          <div id="puzzleTimer" style="font-size:2rem; font-weight:800; color:var(--neon-pink)">${timeLeft}s</div>
        </div>
      </div>
    `;

    this.timer = setInterval(() => {
      timeLeft--;
      const el = document.getElementById('puzzleTimer');
      if (el) el.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(this.timer);
        this.showResults(container, true); // Failed boss
      }
    }, 1000);
  },

  checkPuzzle(selected, correct, container) {
      clearInterval(this.timer);
      if (selected === correct) {
          if (window.Toast) Toast.show("TIMELINE STABILIZED! Chapter Unlocked.", "✨");
          this.score += 5; // Bonus
          this.showResults(container);
      } else {
          if (window.Toast) Toast.show("STABILITY FAILURE! Try again.", "❌");
          this.showResults(container, true); // Failed boss
      }
  },

  getPowerCount(type) {
    const user = (window.Auth && Auth.getUser()) || { powers: {} };
    return (user.powers && user.powers[type]) || 0;
  },

  async usePower(type) {
    const count = this.getPowerCount(type);
    if (count <= 0) {
      if (window.Toast) Toast.show("You don't have any of this power-up!", "🚫");
      return;
    }

    if (type === 'timeFreeze') {
      if (this.isPaused) return;
      this.isPaused = true;
      if (window.Toast) Toast.show("Time Frozen! Clock stopped for 10s.", "⏳");
      document.getElementById('btnTimeFreeze').disabled = true;
      // Subtract power on frontend immediately for responsiveness
      const user = Auth.getUser();
      user.powers.timeFreeze--;
      Auth.updateUser(user);
      
      setTimeout(() => this.resumeTimer(), 10000);
    } 
    else if (type === 'hintVision') {
      const q = this.currentQuestions[this.currentIdx];
      const correctIdx = q.ans;
      const btns = document.querySelectorAll('.quiz-option');
      if (btns[correctIdx]) {
        btns[correctIdx].style.boxShadow = "0 0 15px var(--neon-yellow)";
        btns[correctIdx].style.borderColor = "var(--neon-yellow)";
        if (window.Toast) Toast.show("Hint Vision Active! Look for the glow.", "🔎");
        document.getElementById('btnHintVision').disabled = true;
        
        const user = Auth.getUser();
        user.powers.hintVision--;
        Auth.updateUser(user);
      }
    }
  },

  resumeTimer() {
    this.isPaused = false;
    if (window.Toast) Toast.show("Time resumed!", "▶");
  }
};

window.Game = Game;
