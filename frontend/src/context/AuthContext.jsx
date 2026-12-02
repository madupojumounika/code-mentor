import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const isTokenExpired = (token) => {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    if (typeof payload.exp === "number") {
      return payload.exp * 1000 <= Date.now();
    }
    return false;
  } catch {
    return true;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearAuthStorage = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("accessToken");

    if (
      storedUser &&
      token &&
      token !== "undefined" &&
      token !== "null" &&
      !isTokenExpired(token)
    ) {
      try {
        setUser({ ...JSON.parse(storedUser), token });
      } catch {
        clearAuthStorage();
      }
    } else if (token && isTokenExpired(token)) {
      clearAuthStorage();
    }

    setLoading(false);

    const handleSessionExpired = () => {
      clearAuthStorage();
      setUser(null);
    };
    window.addEventListener("auth:expired", handleSessionExpired);
    return () => window.removeEventListener("auth:expired", handleSessionExpired);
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
    clearAuthStorage();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
