const API_URL = 'http://localhost:9000/api';

const api = {
  // Generic request handler
  async request(endpoint, method = 'GET', data = null, needsAuth = false) {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (needsAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const config = {
      method,
      headers,
    };

    if (data) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);
      const output = await response.json();
      
      if (!response.ok) {
        throw new Error(output.message || 'Something went wrong');
      }
      
      return output;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};
