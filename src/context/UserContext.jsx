import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { userData, adminUser } from "../data/user";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Loading state untuk menghindari flicker

  const login = (email, password, isAdmin = false) => {
    if (isAdmin && email === "admin@digimart.com" && password === "admin123") {
      setUser(adminUser);
      setIsAuthenticated(true);
      localStorage.setItem("digimart-user", JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    } else if (!isAdmin && email === "user@digimart.com" && password === "user123") {
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem("digimart-user", JSON.stringify(userData));
      return { success: true, user: userData };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("digimart-user");
  };

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem("digimart-user", JSON.stringify(updatedUser));
  };

  const checkAuthStatus = useCallback(() => {
    try {
      const savedUser = localStorage.getItem("digimart-user");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Error parsing saved user data:", error);
      localStorage.removeItem("digimart-user");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // useEffect untuk memanggil checkAuthStatus saat component pertama kali dimount
  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const value = {
    user,
    isAuthenticated,
    isLoading, // Tambahkan loading state
    login,
    logout,
    updateProfile,
    checkAuthStatus,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
