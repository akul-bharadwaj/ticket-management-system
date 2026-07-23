import { createContext, useContext, useEffect, useState } from "react";
import {
  getCurrentUser,
  loginUser
} from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    () => localStorage.getItem("ticketflowToken") || ""
  );
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      if (!token) {
        setIsAuthLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser(token);
        setUser(response.user);
      } catch {
        localStorage.removeItem("ticketflowToken");
        setToken("");
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    };

    restoreSession();
  }, [token]);

  const saveSession = (response) => {
    localStorage.setItem("ticketflowToken", response.token);
    setToken(response.token);
    setUser(response.user);
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    saveSession(response);
    return response;
  };

  const logout = () => {
    localStorage.removeItem("ticketflowToken");
    setToken("");
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user && token),
    isAuthLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}