import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('citysense_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const DEFAULT_ADMIN = { username: 'Vinoliya', password: 'Vino@22', role: 'Admin' };

  const register = (username, password, role) => {
    // Prevent registering with admin username
    if (username.toLowerCase() === DEFAULT_ADMIN.username.toLowerCase()) {
      return { success: false, message: 'This username is reserved' };
    }

    const users = JSON.parse(localStorage.getItem('citysense_users') || '[]');
    const existingUser = users.find(u => u.username === username);

    if (existingUser) {
      return { success: false, message: 'Username already exists' };
    }

    const newUser = { username, password, role };
    users.push(newUser);
    localStorage.setItem('citysense_users', JSON.stringify(users));

    return { success: true };
  };

  const login = (username, password) => {
    // Check for default admin
    if (username === DEFAULT_ADMIN.username && password === DEFAULT_ADMIN.password) {
      const sessionUser = { username: DEFAULT_ADMIN.username, role: DEFAULT_ADMIN.role };
      setUser(sessionUser);
      localStorage.setItem('citysense_user', JSON.stringify(sessionUser));
      return { success: true };
    }

    const users = JSON.parse(localStorage.getItem('citysense_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);


    if (user) {
      const sessionUser = { username: user.username, role: user.role };
      setUser(sessionUser);
      localStorage.setItem('citysense_user', JSON.stringify(sessionUser));
      return { success: true };
    } else {
      return { success: false, message: 'Invalid username or password' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('citysense_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
