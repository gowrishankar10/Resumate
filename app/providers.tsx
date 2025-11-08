"use client";

import { createContext, useContext, ReactNode } from "react";
import { useSession, SessionProvider } from "next-auth/react";

interface AuthContextType {
  user: any;
  isPremium: boolean;
  setUser: (user: any) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isPremium: false,
  setUser: () => {},
});

function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();

  const contextValue: AuthContextType = {
    user: session?.user || null,
    isPremium: session?.user?.isPremium || false,
    setUser: () => {}, // Not used with NextAuth
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AuthProvider>{children}</AuthProvider>
    </SessionProvider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
