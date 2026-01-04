import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ role: 'guest' });

  useEffect(() => {
    // fetch mock current user
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => setUser({ role: 'guest' }));
  }, []);

  const login = (email, password) => {
    // mock login
    setUser({ role: 'free', email });
  };

  const logout = () => setUser({ role: 'guest' });

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
