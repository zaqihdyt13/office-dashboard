import { useState } from "react";
import AuthContext from "./AuthContext.jsx";
import authService from "../features/auth/services/authService.js";

const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(() => sessionStorage.getItem("accessToken"));

  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = async (credentials) => {
    const result = await authService.login(credentials);

    sessionStorage.setItem("accessToken", result.accessToken);
    sessionStorage.setItem("user", JSON.stringify(result.user));

    setAccessToken(result.accessToken);
    setUser(result.user);

    return result.user;
  };

  const logout = () => {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("user");

    setAccessToken(null);
    setUser(null);
  };

  const value = {
    accessToken,
    user,
    isAuthenticated: Boolean(accessToken),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
