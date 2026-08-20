import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'register'
  const { showToast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem('cybershop_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse saved user credentials:', err);
        localStorage.removeItem('cybershop_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const userData = response.data.data;
      setUser(userData);
      localStorage.setItem('cybershop_user', JSON.stringify(userData));
      showToast(`Welcome back, ${userData.name}!`, 'success');
      setIsAuthModalOpen(false);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please check credentials.';
      showToast(message, 'error');
      return { success: false, message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const userData = response.data.data;
      setUser(userData);
      localStorage.setItem('cybershop_user', JSON.stringify(userData));
      showToast(`Welcome to CyberShop, ${userData.name}!`, 'success');
      setIsAuthModalOpen(false);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed.';
      showToast(message, 'error');
      return { success: false, message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cybershop_user');
    showToast('Signed out of CyberShop Network', 'info');
  };

  const updateProfile = async (updateData) => {
    try {
      const response = await api.put('/auth/profile', updateData);
      // The profile endpoint intentionally never returns a token. Preserve the
      // active token so an innocuous profile update does not sign the user out.
      const updatedUser = { ...response.data.data, token: user?.token };
      setUser(updatedUser);
      localStorage.setItem('cybershop_user', JSON.stringify(updatedUser));
      showToast('Profile & Neural Address Updated', 'success');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed.';
      showToast(message, 'error');
      return { success: false, message };
    }
  };

  const openLoginModal = () => {
    setAuthModalMode('login');
    setIsAuthModalOpen(true);
  };

  const openRegisterModal = () => {
    setAuthModalMode('register');
    setIsAuthModalOpen(true);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        openLoginModal,
        openRegisterModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
