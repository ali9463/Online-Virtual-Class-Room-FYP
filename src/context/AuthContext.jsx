import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (rollNumber, password) => {
    // Mock authentication - in real app, this would be an API call
    if (rollNumber && password) {
      const userData = {
        rollNumber,
        name: `Student ${rollNumber}`,
        email: `${rollNumber}@university.edu`,
        course: 'Computer Science',
        year: '3rd Year'
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = (userData) => {
    // Mock signup - in real app, this would be an API call
    const newUser = {
      ...userData,
      name: `${userData.firstName} ${userData.lastName}`,
      email: `${userData.rollNumber}@university.edu`
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
