import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      try {
        const currentUser = authService.getCurrentUser();
        if (currentUser) {
          console.log('✅ User loaded from localStorage:', currentUser);
          setUser(currentUser);
        }
      } catch (error) {
        console.error('❌ Error loading user:', error);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (credentials) => {
    try {
      console.log('🔐 Attempting login...');
      
      // Ensure credentials are properly formatted
      const { email, password } = credentials;
      
      if (!email || !password) {
        return { 
          success: false, 
          error: 'Email and password are required' 
        };
      }
      
      const data = await authService.login(email.trim(), password.trim());
      
      if (data && data.user) {
        console.log('✅ Login successful, user:', data.user);
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      // Extract meaningful error message
      const errorMessage = error.message || 'Login failed. Please check your credentials.';
      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData) => {
    try {
      console.log('📝 Attempting registration...');
      const data = await authService.register(userData);
      
      if (data && data.user) {
        console.log('✅ Registration successful, user:', data.user);
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      const errorMessage = error.message || 'Registration failed';
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    console.log('👋 User logged out');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};