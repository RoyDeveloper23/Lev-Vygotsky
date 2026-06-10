"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "estudiante" | "admin";

export interface AuthUser {
  username: string;
  role: UserRole;
  displayName: string;
  curso?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const MOCK_USERS: Record<string, { password: string; user: AuthUser }> = {
  estudiante: {
    password: "estudiante123",
    user: {
      username: "estudiante",
      role: "estudiante",
      displayName: "Representante García",
      curso: "7mo de Básica",
    },
  },
  admin: {
    password: "admin123",
    user: {
      username: "admin",
      role: "admin",
      displayName: "Directora Silva",
    },
  },
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("lev_user");
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch {
          sessionStorage.removeItem("lev_user");
        }
      }
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    const entry = MOCK_USERS[username.toLowerCase()];
    if (entry && entry.password === password) {
      setUser(entry.user);
      sessionStorage.setItem("lev_user", JSON.stringify(entry.user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("lev_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
