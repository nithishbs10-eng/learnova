// ===== AUTH MODULE =====
const Auth = {
  getUser() { const u = localStorage.getItem('ln_user'); return u ? JSON.parse(u) : null; },
  getToken() { return localStorage.getItem('ln_token'); },
  isLoggedIn() { return !!this.getToken() && !!this.getUser(); },

  setSession(data) {
    localStorage.setItem('ln_token', data.token);
    localStorage.setItem('ln_user', JSON.stringify(data.user));
  },

  updateUser(updates) {
    const user = this.getUser();
    if (user) {
      localStorage.setItem('ln_user', JSON.stringify({ ...user, ...updates }));
    }
  },

  logout() {
    localStorage.removeItem('ln_token');
    localStorage.removeItem('ln_user');
    window.location.href = '/login.html';
  },

  requireAuth() {
    if (!this.isLoggedIn()) window.location.href = '/login.html';
  },

  async signup(name, email, password) {
    const data = await api.post('/auth/signup', { name, email, password });
    this.setSession(data);
    return data;
  },

  async login(email, password) {
    const data = await api.post('/auth/login', { email, password });
    this.setSession(data);
    return data;
  },

  async refreshUser() {
    const data = await api.get('/auth/me');
    localStorage.setItem('ln_user', JSON.stringify(data.user));
    return data.user;
  }
};

window.Auth = Auth;
