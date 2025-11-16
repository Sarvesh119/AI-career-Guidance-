import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const token = localStorage.getItem('ai_token');
    const userStr = localStorage.getItem('ai_user');
    if(token && userStr) setUser(JSON.parse(userStr));
  }, []);

  const login = ({ token, user }) => {
    localStorage.setItem('ai_token', token);
    localStorage.setItem('ai_user', JSON.stringify(user));
    setUser(user);
  };
  const logout = () => {
    localStorage.removeItem('ai_token');
    localStorage.removeItem('ai_user');
    localStorage.removeItem('ai_profile');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
