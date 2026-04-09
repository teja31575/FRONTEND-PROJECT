import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      // Response format: { data: { success: boolean, message: string, data: { token, ...user } } }
      const { data: responseBody } = response;

      if (responseBody.success) {
        const userData = responseBody.data;
        const formattedUser = {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          role: userData.role, // ROLE_ADMIN, ROLE_STUDENT, etc.
        };

        setToken(userData.token);
        setUser(formattedUser);

        localStorage.setItem("token", userData.token);
        localStorage.setItem("user", JSON.stringify(formattedUser));
        
        return userData;
      } else {
        throw new Error(responseBody.message || "Invalid credentials");
      }
    } catch (err) {
      throw err;
    }
  };

  const register = async (name, email, password, role = "student") => {
    try {
      const response = await authService.register(name, email, password, role);
      const { data: responseBody } = response;
      if (!responseBody.success) {
        throw new Error(responseBody.message || "Registration failed");
      }
      return responseBody;
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const isAdmin = () => user?.role === "ROLE_ADMIN";
  const isStudent = () => user?.role === "ROLE_STUDENT";
  const isLoggedIn = () => !!token && !!user;

  const value = {
    user,
    token,
    isLoading,
    login,
    logout,
    register,
    isAdmin,
    isStudent,
    isLoggedIn,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
