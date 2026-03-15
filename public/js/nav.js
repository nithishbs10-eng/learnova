// ===== NAVBAR & AI ASSISTANT =====
const Nav = {
  init() {
    const user = typeof Auth !== 'undefined' ? Auth.getUser() : null;
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navHTML = `
    <nav class="navbar">
      <a href="/index.html" class="nav-logo">🎮 Learnova</a>
      <div class="nav-links">
        <a href="/index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a>
        <a href="/dashboard.html" class="${currentPage === 'dashboard.html' ? 'active' : ''}">Dashboard</a>
        <a href="/languages.html" class="${currentPage === 'languages.html' ? 'active' : ''}">Learn</a>
        <a href="/leaderboard.html" class="${currentPage === 'leaderboard.html' ? 'active' : ''}">Leaderboard</a>
        <a href="/achievements.html" class="${currentPage === 'achievements.html' ? 'active' : ''}">Achievements</a>
      </div>
      <div class="nav-actions">
        ${user ? `
          <span class="nav-xp">⭐ ${user.xp || 0} XP</span>
          <div class="dropdown" id="navDropdown">
            <div class="nav-user" onclick="document.getElementById('navDropdown').classList.toggle('open')">
              <div class="nav-avatar">${user.avatar || '🧑‍💻'}</div>
              <span style="font-weight:600;font-size:0.9rem">${user.name || 'Coder'}</span>
            </div>
            <div class="dropdown-menu">
              <a href="/profile.html" class="dropdown-item">👤 Profile</a>
              <a href="/achievements.html" class="dropdown-item">🏆 Achievements</a>
              <div class="dropdown-item" onclick="Auth.logout()" style="color:#ff2d78">🚪 Logout</div>
            </div>
          </div>
        ` : `
          <a href="/login.html" class="btn btn-secondary btn-sm">Login</a>
          <a href="/login.html?tab=signup" class="btn btn-primary btn-sm">Sign Up</a>
        `}
      </div>
    </nav>`;

    const toastHTML = `<div class="toast-container" id="toastContainer"></div>`;

    const aiHTML = `
    <button class="ai-btn" id="aiBtn" onclick="Nav.toggleAI()" title="AI Code Assistant">🤖</button>
    <div class="ai-panel" id="aiPanel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <span style="font-weight:700;font-size:1rem">🤖 AI Assistant</span>
        <button onclick="Nav.toggleAI()" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1.2rem">✕</button>
      </div>
      <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:14px">Need help? I can assist with code concepts!</div>
      <div id="aiHints"></div>
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap" id="aiQuickBtns">
        <button class="btn btn-ghost btn-sm" onclick="Nav.aiHint('syntax')">📖 Syntax</button>
        <button class="btn btn-ghost btn-sm" onclick="Nav.aiHint('debug')">🐛 Debug Tips</button>
        <button class="btn btn-ghost btn-sm" onclick="Nav.aiHint('example')">💡 Example</button>
      </div>
    </div>`;

    document.body.insertAdjacentHTML('afterbegin', navHTML + toastHTML);
    document.body.insertAdjacentHTML('beforeend', aiHTML);

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      const dd = document.getElementById('navDropdown');
      if (dd && !dd.contains(e.target)) dd.classList.remove('open');
    });
  },

  toggleAI() {
    document.getElementById('aiPanel').classList.toggle('open');
  },

  aiHint(type) {
    const hints = {
      syntax: ['Use semicolons at end of statements in C/C++', 'Python uses indentation instead of braces', 'Declare variables before use in C'],
      debug: ['Check for missing semicolons', 'Verify your loop conditions', 'Make sure arrays are indexed from 0', 'Check for type mismatches'],
      example: ['printf("Hello %s", name); // C output', 'cout << "Hello " << name; // C++ output', 'print(f"Hello {name}") // Python output'],
    };
    const list = hints[type];
    const hint = list[Math.floor(Math.random() * list.length)];
    const el = document.getElementById('aiHints');
    el.innerHTML = `<div style="background:var(--surface-2);border-radius:8px;padding:12px;font-size:0.85rem;border:1px solid var(--neon-blue);color:var(--neon-blue)">${hint}</div>`;
  }
};

// ===== TOAST NOTIFICATIONS =====
const Toast = {
  show(msg, icon = '✅', duration = 3500) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span style="font-size:1.3rem">${icon}</span><span>${msg}</span>`;
    container.appendChild(t);
    setTimeout(() => t.remove(), duration);
  },
  xp(amount) { this.show(`+${amount} XP earned!`, '⭐'); },
  badge(name, icon) { this.show(`Badge unlocked: ${name}!`, icon); },
  levelUp(level) { this.show(`Level Up! You reached Level ${level}!`, '🚀'); },
};

window.Nav = Nav;
window.Toast = Toast;

document.addEventListener('DOMContentLoaded', () => Nav.init());
