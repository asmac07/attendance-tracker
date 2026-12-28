import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/auth/profile");
        setTeacher(res.data.data);
      } catch {
        setTeacher(null);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const register = async (details) => {
    await api.post("/auth/register", details);
  };

  const login = async (details) => {
    const res = await api.post("/auth/login", details);
    setTeacher(res.data.data);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setTeacher(null);
  };

  return (
    <AuthContext.Provider value={{ teacher, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);