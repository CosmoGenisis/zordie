import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/components/ui/use-toast";

export type UserRole = "hr" | "jobseeker";

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  role: UserRole;
}

interface StoredUser extends UserProfile {
  password: string;
}

interface AuthResult {
  error: Error | null;
  data: UserProfile | null;
}

interface AuthContextType {
  user: UserProfile | null;
  session: { user: UserProfile } | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  isDemoAuth: true;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string, role: UserRole) => Promise<AuthResult>;
  signOut: () => Promise<{ error: null }>;
  getUserDashboardPath: () => string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const DEMO_ACCOUNTS: StoredUser[] = [
  {
    id: "demo-candidate",
    displayName: "Demo Candidate",
    email: "candidate@zordie.demo",
    password: "demo1234",
    role: "jobseeker",
  },
  {
    id: "demo-hr",
    displayName: "Demo Hiring Manager",
    email: "hr@zordie.demo",
    password: "demo1234",
    role: "hr",
  },
];

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  userProfile: null,
  isLoading: false,
  isDemoAuth: true,
  signIn: async () => ({ error: null, data: null }),
  signUp: async () => ({ error: null, data: null }),
  signOut: async () => ({ error: null }),
  getUserDashboardPath: () => "/dashboard-selector",
});

function readStoredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem("zordie_users");
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function toProfile(user: StoredUser): UserProfile {
  return { id: user.id, displayName: user.displayName, email: user.email, role: user.role };
}

/**
 * Demo-only authentication.
 *
 * Accounts live in this browser's localStorage so the portfolio demo works
 * without a backend. This is not production authentication: a real deployment
 * must use a managed auth provider (for example Supabase Auth) with
 * server-side authorisation and row-level security.
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("zordie_user");
      if (storedUser) setUser(JSON.parse(storedUser) as UserProfile);
    } catch {
      localStorage.removeItem("zordie_user");
    }
    setIsLoading(false);
  }, []);

  const persistSession = (profile: UserProfile) => {
    localStorage.setItem("zordie_user", JSON.stringify(profile));
    setUser(profile);
  };

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const normalisedEmail = email.trim().toLowerCase();
      const foundUser = [...DEMO_ACCOUNTS, ...readStoredUsers()].find(
        (candidate) => candidate.email.toLowerCase() === normalisedEmail,
      );
      if (!foundUser || foundUser.password !== password) {
        return { error: new Error("Invalid demo email or password"), data: null };
      }
      const profile = toProfile(foundUser);
      persistSession(profile);
      return { error: null, data: profile };
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password: string, role: UserRole): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const normalisedEmail = email.trim().toLowerCase();
      const users = readStoredUsers();
      const exists = [...DEMO_ACCOUNTS, ...users].some(
        (candidate) => candidate.email.toLowerCase() === normalisedEmail,
      );
      if (exists) return { error: new Error("An account with this email already exists"), data: null };
      if (password.length < 8) {
        return { error: new Error("Use at least 8 characters for the demo password"), data: null };
      }

      const newUser: StoredUser = {
        id: `demo-${Date.now().toString(36)}`,
        displayName: normalisedEmail.split("@")[0],
        email: normalisedEmail,
        password,
        role,
      };
      localStorage.setItem("zordie_users", JSON.stringify([...users, newUser]));
      const profile = toProfile(newUser);
      persistSession(profile);
      return { error: null, data: profile };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    localStorage.removeItem("zordie_user");
    setUser(null);
    toast({ title: "Logged out", description: "You have been successfully logged out." });
    return { error: null };
  };

  const getUserDashboardPath = () => {
    if (!user) return "/login";
    return user.role === "hr" ? "/company-dashboard" : "/job-seeker-dashboard";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session: user ? { user } : null,
        userProfile: user,
        isLoading,
        isDemoAuth: true,
        signIn,
        signUp,
        signOut,
        getUserDashboardPath,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = (): AuthContextType => useContext(AuthContext);
