import { createContext, useContext, useState, type ReactNode } from "react";

export type UserRole = "guest" | "user" | "admin";

interface AuthContextValue {
  role: UserRole;
  userName: string;
  setRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("guest");
  const userName = role === "admin" ? "Admin CareerPath" : "Mahasiswa TI";

  return (
    <AuthContext.Provider value={{ role, userName, setRole }}>
      {children}
    </AuthContext.Provider>
  );
}