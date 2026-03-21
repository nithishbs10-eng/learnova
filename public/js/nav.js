// ===== NAVBAR & AI ASSISTANT =====
const Nav = {
  init() {
    const user = typeof Auth !== 'undefined' ? Auth.getUser() : null;
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Inject animated mesh background
    const meshDiv = document.createElement('div');
    meshDiv.className = 'mesh-gradient';
    document.body.prepend(meshDiv);

    // Inject floating background
    this.initFloatingIcons();

    // Inject SVG Favicon
    const faviconSVG = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#00d4ff"/><stop offset="100%" style="stop-color:#b14fff"/></linearGradient></defs><rect width="100" height="100" rx="20" fill="#0a0a0f"/><text x="50" y="68" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="60" fill="url(#g)">L</text></svg>`)}`;
    const link = document.createElement('link');
    link.rel = 'icon'; link.type = 'image/svg+xml'; link.href = faviconSVG;
    document.head.appendChild(link);

    const navHTML = `
    <nav class="navbar" id="mainNavbar">
      <a href="/index.html" class="nav-logo">🎮 Learnova</a>
      <button class="nav-hamburger" id="navHamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links" id="navLinks">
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

    // Professional Footer
    const footerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">🎮 Learnova</div>
            <p class="footer-desc">Level up your coding skills through gamified learning. Master C, C++, and Python with interactive challenges and earn rewards along the way.</p>
          </div>
          <div>
            <div class="footer-heading">Platform</div>
            <div class="footer-links">
              <a href="/languages.html">Languages</a>
              <a href="/dashboard.html">Dashboard</a>
              <a href="/leaderboard.html">Leaderboard</a>
              <a href="/achievements.html">Achievements</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">Learn</div>
            <div class="footer-links">
              <a href="/languages.html?lang=c">C Programming</a>
              <a href="/languages.html?lang=cpp">C++ Programming</a>
              <a href="/languages.html?lang=python">Python</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">Account</div>
            <div class="footer-links">
              <a href="/profile.html">Profile</a>
              <a href="/login.html">Login</a>
              <a href="/login.html?tab=signup">Sign Up</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span class="footer-bottom-text">© 2026 Learnova. Made with 💜 for developers.</span>
          <div class="footer-socials">
            <a href="#" title="GitHub">🐙</a>
            <a href="#" title="Twitter">🐦</a>
            <a href="#" title="Discord">💬</a>
          </div>
        </div>
      </div>
    </footer>`;

    document.body.insertAdjacentHTML('afterbegin', navHTML + toastHTML);
    document.body.insertAdjacentHTML('beforeend', aiHTML);

    // Don't add footer on login page
    if (currentPage !== 'login.html') {
      const wrapper = document.querySelector('.page-wrapper');
      if (wrapper) wrapper.insertAdjacentHTML('beforeend', footerHTML);
    }

    // Hamburger toggle
    const hamburger = document.getElementById('navHamburger');
    const navLinksEl = document.getElementById('navLinks');
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinksEl.classList.toggle('open');
      });
      // Close mobile menu when a link is clicked
      navLinksEl.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          hamburger.classList.remove('open');
          navLinksEl.classList.remove('open');
        });
      });
    }

    // Scroll shadow on navbar
    const navbar = document.getElementById('mainNavbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }, { passive: true });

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
      syntax: ['Use semicolons at end of statements in C/C++', 'Python uses indentation instead of braces', 'Declare variables before use in C', 'Use #include for header files in C/C++', 'Python uses def to define functions'],
      debug: ['Check for missing semicolons', 'Verify your loop conditions', 'Make sure arrays are indexed from 0', 'Check for type mismatches', 'Use printf/cout to trace variable values'],
      example: ['printf("Hello %s", name); // C output', 'cout << "Hello " << name; // C++ output', 'print(f"Hello {name}") // Python output', 'int arr[5] = {1,2,3,4,5}; // C array', 'vector<int> v = {1,2,3}; // C++ vector'],
    };
    const list = hints[type];
    const hint = list[Math.floor(Math.random() * list.length)];
    const el = document.getElementById('aiHints');
    el.innerHTML = `<div style="background:var(--surface-2);border-radius:8px;padding:12px;font-size:0.85rem;border:1px solid var(--neon-blue);color:var(--neon-blue)">${hint}</div>`;
  },

  initFloatingIcons() {
    const container = document.createElement('div');
    container.className = 'floating-background';
    document.body.appendChild(container);

    const icons = ['📚', '⚛️', '⚙️', '➕', '{ }', ' [ ] ', ' ( ) ', '💡', '🚀', '⭐'];
    const count = 20;

    for (let i = 0; i < count; i++) {
        this.createIcon(container, icons);
    }
  },

  createIcon(container, icons) {
    const icon = document.createElement('div');
    icon.className = 'floating-icon';
    icon.textContent = icons[Math.floor(Math.random() * icons.length)];
    
    // Random starting position
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    
    // Random translation and rotation
    const tx = (Math.random() - 0.5) * 400;
    const ty = (Math.random() - 0.5) * 400;
    const tr = (Math.random() - 0.5) * 360;
    
    icon.style.left = `${startX}px`;
    icon.style.top = `${startY}px`;
    icon.style.setProperty('--tx', `${tx}px`);
    icon.style.setProperty('--ty', `${ty}px`);
    icon.style.setProperty('--tr', `${tr}deg`);
    
    // Random delay and duration
    icon.style.animationDelay = `${Math.random() * 20}s`;
    icon.style.animationDuration = `${15 + Math.random() * 15}s`;
    
    container.appendChild(icon);

    // Respawn icon after animation
    icon.addEventListener('animationiteration', () => {
        icon.style.left = `${Math.random() * window.innerWidth}px`;
        icon.style.top = `${Math.random() * window.innerHeight}px`;
    });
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
