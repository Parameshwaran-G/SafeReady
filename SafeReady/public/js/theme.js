// public/js/theme.js
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('themeToggle');
  
  if (!toggleBtn) return;

  // Check saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    toggleBtn.innerHTML = '☀️'; // Sun icon for light mode toggle
  }

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';
    
    if (currentTheme === 'dark') {
      newTheme = 'light';
      document.documentElement.removeAttribute('data-theme');
      toggleBtn.innerHTML = '🌙'; // Moon icon for dark mode toggle
    } else {
      newTheme = 'dark';
      document.documentElement.setAttribute('data-theme', 'dark');
      toggleBtn.innerHTML = '☀️';
    }
    
    localStorage.setItem('theme', newTheme);
  });
});
