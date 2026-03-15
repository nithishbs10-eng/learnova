// ===== GAME ENGINE =====
const Game = {
  currentQuestions: [],
  currentIdx: 0,
  score: 0,
  timer: null,
  onComplete: null,

  // ---- QUIZ MODE ----
  startQuiz(container, questions, onComplete) {
    this.currentQuestions = questions;
    this.currentIdx = 0;
    this.score = 0;
    this.onComplete = onComplete;
    this.renderQuestion(container);
  },

  renderQuestion(container) {
    const q = this.currentQuestions[this.currentIdx];
    const total = this.currentQuestions.length;
    container.innerHTML = `
      <div class="fade-in">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <span class="badge badge-blue">Question ${this.currentIdx + 1} / ${total}</span>
          <span style="color:var(--neon-yellow);font-weight:700">Score: ${this.score}/${this.currentIdx}</span>
        </div>
        <div style="font-size:1.15rem;font-weight:600;margin-bottom:24px;line-height:1.5">${q.q}</div>
        <div id="quizOptions">
          ${q.opts.map((opt, i) => `<button class="quiz-option" data-idx="${i}" onclick="Game.checkAnswer(this, ${i}, ${q.ans}, '${container.id}')">${opt}</button>`).join('')}
        </div>
        <div id="quizFeedback" style="margin-top:16px;min-height:44px"></div>
      </div>`;
  },

  checkAnswer(btn, selected, correct, containerId) {
    const container = document.getElementById(containerId);
    const allBtns = container.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.disabled = true);
    const isCorrect = selected === correct;
    if (isCorrect) { btn.classList.add('correct'); this.score++; }
    else { btn.classList.add('wrong'); allBtns[correct].classList.add('correct'); }
    document.getElementById('quizFeedback').innerHTML =
      `<div style="color:${isCorrect ? 'var(--neon-green)' : 'var(--neon-pink)'};font-weight:600">${isCorrect ? '✅ Correct!' : '❌ Wrong! The answer was: ' + this.currentQuestions[this.currentIdx].opts[correct]}</div>`;

    setTimeout(() => {
      this.currentIdx++;
      if (this.currentIdx < this.currentQuestions.length) {
        this.renderQuestion(container);
      } else {
        this.showResults(container);
      }
    }, 1500);
  },

  showResults(container) {
    const total = this.currentQuestions.length;
    const pct = Math.round((this.score / total) * 100);
    const msg = pct >= 75 ? '🎉 Great job! Level Complete!' : '📚 Keep practicing!';
    const passed = pct >= 50;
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
  startSpeedChallenge(container, questions, onComplete) {
    this.currentQuestions = [...questions].sort(() => Math.random() - 0.5).slice(0, 5);
    this.currentIdx = 0;
    this.score = 0;
    this.onComplete = onComplete;
    let timeLeft = 15;
    container.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <span class="badge badge-purple">⚡ Speed Challenge</span>
          <span id="speedTimer" style="font-size:1.5rem;font-weight:800;color:var(--neon-yellow)">⏱ 15s</span>
        </div>
        <div id="speedQ"></div>
      </div>`;

    const renderSpeedQ = () => {
      const q = this.currentQuestions[this.currentIdx];
      if (!q) { clearInterval(this.timer); this.showResults(container); return; }
      document.getElementById('speedQ').innerHTML = `
        <div style="font-size:1.05rem;font-weight:600;margin-bottom:16px">${q.q}</div>
        ${q.opts.map((o, i) => `<button class="quiz-option" style="padding:10px 16px" onclick="Game.speedAnswer(${i}, ${q.ans})">${o}</button>`).join('')}`;
    };

    this.timer = setInterval(() => {
      timeLeft--;
      const el = document.getElementById('speedTimer');
      if (el) el.textContent = `⏱ ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(this.timer);
        this.showResults(container);
      }
    }, 1000);

    this.speedRender = renderSpeedQ;
    renderSpeedQ();
  },

  speedAnswer(selected, correct) {
    if (selected === correct) this.score++;
    this.currentIdx++;
    if (this.speedRender) this.speedRender();
  },
};

window.Game = Game;
