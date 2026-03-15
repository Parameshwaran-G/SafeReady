const auth = {
  getToken() {
    return localStorage.getItem('token');
  },
  
  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  setSession(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  // Update Navigation UI depending on auth status
  updateNav() {
    const authLinks = document.getElementById('authLinks');
    const userLinks = document.getElementById('userLinks');
    
    if (this.isAuthenticated()) {
      if (authLinks) authLinks.classList.add('hidden');
      if (userLinks) {
        userLinks.classList.remove('hidden');
        const userNameSpan = document.getElementById('userNameDisplay');
        if (userNameSpan) {
          userNameSpan.textContent = this.getUser().name;
        }
      }
    } else {
      if (authLinks) authLinks.classList.remove('hidden');
      if (userLinks) userLinks.classList.add('hidden');
    }
  }
};

// Global logout listener
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      auth.logout();
    });
  }
  
  // Call updateNav on load if the elements exist
  auth.updateNav();
});
