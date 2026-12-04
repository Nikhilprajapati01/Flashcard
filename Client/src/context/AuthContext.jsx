import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(true);

  // Page khulte hi check karo — Pehle se Login hai ya Demo hai?
  useEffect(() => {
    const token = localStorage.getItem('token');
    const tempId = localStorage.getItem('tempId');
    if (token) {
      const savedUser = localStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));
    } else if (tempId) {
      setIsDemo(true);
    }
    setLoading(false);
  }, []);

  // 1. LOGIN — Token + User save karo
  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.removeItem('tempId');
    setUser(userData);
    setIsDemo(false);
  };

  // 2. SIGNUP — Login jaisa hi hai
  const signup = (token, userData) => {
    login(token, userData);
  };

  // 3. DEMO START — Backend se tempId leke aao
  const startDemo = async () => {
    const res = await api.post('/demo/start');
    const { tempId } = res.data;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.setItem('tempId', tempId);
    setUser(null);
    setIsDemo(true);
    return tempId;
  };

  // 4. LOGOUT — Sab delete karo
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('tempId');
    setUser(null);
    setIsDemo(false);
  };

  return (
    <AuthContext.Provider value={{ user, isDemo, loading, login, signup, startDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}