"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  username: string;
  teamName: string;
  isAdmin?: boolean;
};

type UserContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = sessionStorage.getItem("borderland-user");
      if (storedUser) {
        setUserState(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from sessionStorage", error);
    }
    setIsLoading(false);
  }, []);

  const setUser = (user: User | null) => {
    if (user) {
        const isAdmin = user.username === 'admin';
        const userWithRole = { ...user, isAdmin };
        setUserState(userWithRole);
        sessionStorage.setItem("borderland-user", JSON.stringify(userWithRole));
    } else {
        setUserState(null);
        sessionStorage.removeItem("borderland-user");
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
