import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("accessToken");

    if (storedUser && token && token !== "undefined" && token !== "null") {
      try {
        setUser({ ...JSON.parse(storedUser), token });
      } catch {
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
      }
    }

    setLoading(false);
  }, []);

  const login = (token, userData) => {
    const merged = { ...userData, token };
    setUser(merged);
    localStorage.setItem("user", JSON.stringify(userData));
    if (token) {
      localStorage.setItem("accessToken", token);
    }
  };

  const updateUser = (partialUser) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partialUser };
      const { token, ...withoutToken } = updated;
      localStorage.setItem("user", JSON.stringify(withoutToken));
      return updated;
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
