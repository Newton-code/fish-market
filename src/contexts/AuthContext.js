import React, { createContext, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      // Backend returns: { message, user: {...}, token }
      const userData = {
        ...response.data.user,
        token: response.data.token
      };
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      
      // Handle timeout
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        throw new Error('Connection timeout. Please check if the backend server is running.');
      }
      
      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.code === 'NETWORK_ERROR') {
        throw new Error('Cannot connect to server. Please ensure the backend is running.');
      }
      
      throw new Error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  const register = async (email, password, role = 'buyer', name = '') => {
    try {
      const response = await api.post('/auth/register', { email, password, role, name });
      // Backend returns: { message, user: {...}, token }
      const userData = {
        ...response.data.user,
        token: response.data.token
      };
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      
      // Handle timeout
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        throw new Error('Connection timeout. Please check if the backend server is running.');
      }
      
      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.code === 'NETWORK_ERROR') {
        throw new Error('Cannot connect to server. Please ensure the backend is running.');
      }
      
      throw new Error(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
