// frontend/lib/auth.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: { name: string; email: string; password: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    accessToken: null,
    isAuthenticated: false,
    loading: true,
  });

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setAuthState({
          user,
          accessToken: token,
          isAuthenticated: true,
          loading: false,
        });
      } catch (error) {
        console.error('Failed to parse user data', error);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        setAuthState({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          loading: false,
        });
      }
    } else {
      setAuthState(prev => ({
        ...prev,
        loading: false,
      }));
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        credentials: 'include' // ВАЖНО для HTTP-only cookies
      });

      // Проверяем статус ответа до вызова .json()
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Login failed' })); // Пытаемся получить JSON ошибки
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json(); // Теперь можно безопасно вызвать .json()

      const { user, accessToken } = data;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('user', JSON.stringify(user));

      setAuthState({
        user,
        accessToken,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error: any) { // Явно указываем тип ошибки
      console.error('Login error:', error);
      throw error; // Перебрасываем ошибку наверх, чтобы компонент мог её обработать
    }
  };

  const register = async (userData: { name: string; email: string; password: string }) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
        credentials: 'include' // ВАЖНО для HTTP-only cookies
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Registration failed' }));
        throw new Error(errorData.message || 'Registration failed');
      }

      // Auto-login after registration
      await login(userData.email, userData.password);
    } catch (error: any) { // Явно указываем тип ошибки
      console.error('Registration error:', error);
      throw error; // Перебрасываем ошибку наверх
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include' // ВАЖНО для HTTP-only cookies
      });
    } catch (error) {
      console.error('Logout API call failed:', error);
      // Даже если API вызов не удался, очистим локальное состояние
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      setAuthState({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};