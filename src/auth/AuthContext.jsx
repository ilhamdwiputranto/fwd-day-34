import { createContext, useContext, useState } from "react";
import * as mockAuthService from "../services/mockAuthService.js";

const AuthContext = createContext(null);

// Sesi hanya disimpan di state React: refresh halaman = logout
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function login(email, password) {
    setIsLoading(true);
    setError(null);
    try {
      const loggedInUser = await mockAuthService.login(email, password);
      setUser(loggedInUser);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    setUser(null);
  }

  const value = { user, isLoading, error, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai di dalam AuthProvider");
  }
  return context;
}
