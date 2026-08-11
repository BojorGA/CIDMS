import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const authService = {
  async register(userData) {
    try {
      console.log('📤 Sending registration request to:', `${API_URL}/auth/register`);
      console.log('📤 Data:', userData);
      
      const response = await axios.post(`${API_URL}/auth/register`, userData);
      console.log('✅ Registration response:', response.data);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      console.error('❌ Registration error:', error);
      // Log more detailed error information
      if (error.response) {
        console.error('Server response:', error.response.data);
        console.error('Status code:', error.response.status);
      }
      throw error;
    }
  },

  async login(email, password) {
    try {
      console.log('📤 Sending login request to:', `${API_URL}/auth/login`);
      console.log('📤 Email:', email);
      console.log('📤 Password length:', password.length);
      
      // Make sure we're sending the right format
      const loginData = { 
        email: email.trim(), 
        password: password.trim() 
      };
      
      const response = await axios.post(`${API_URL}/auth/login`, loginData);
      console.log('✅ Login response:', response.data);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      console.error('❌ Login error:', error);
      
      // Enhanced error logging
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        console.error('Server response data:', error.response.data);
        console.error('Server response status:', error.response.status);
        console.error('Server response headers:', error.response.headers);
        
        // Throw a more specific error message
        const errorMessage = error.response.data.message || 
                            error.response.data.error || 
                            'Login failed';
        throw new Error(errorMessage);
      } else if (error.request) {
        // The request was made but no response was received
        console.error('No response received:', error.request);
        throw new Error('No response from server. Please check your connection.');
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error('Request setup error:', error.message);
        throw error;
      }
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken() {
    return localStorage.getItem('token');
  }
};

export default authService;