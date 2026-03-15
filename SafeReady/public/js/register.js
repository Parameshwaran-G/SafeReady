document.addEventListener('DOMContentLoaded', () => {
  // If already logged in, redirect home
  if (auth.isAuthenticated()) {
    window.location.href = '/index.html';
  }

  const registerForm = document.getElementById('registerForm');
  const errorMsg = document.getElementById('errorMsg');

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      errorMsg.style.display = 'none';
      const data = await api.request('/auth/register', 'POST', { name, email, password });
      
      auth.setSession(data.token, { id: data._id, name: data.name, email: data.email });
      window.location.href = '/index.html'; // Redirect on success
      
    } catch (error) {
      errorMsg.textContent = error.message;
      errorMsg.style.display = 'block';
    }
  });
});
