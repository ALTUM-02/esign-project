import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import api from "../services/api";

export type User = {
  id?: number;
  username: string;
  email: string;
};

type Tokens = {
  access: string;
  refresh: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (tokens: Tokens, user?: User | null) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const readStoredUser = (): User | null => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
};

const fetchMe = async (): Promise<User | null> => {
  try {
    const { data } = await api.get("/me/");
    return { id: data.id, username: data.username, email: data.email };
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );
  const [user, setUser] = useState<User | null>(readStoredUser);

  const saveUser = (next: User | null) => {
    setUser(next);
    if (next) localStorage.setItem("user", JSON.stringify(next));
    else localStorage.removeItem("user");
  };

  /* Logged in from an older session but no profile cached -> fetch it */
  useEffect(() => {
    if (token && !user) {
      fetchMe().then((me) => me && saveUser(me));
    }
  }, [token, user]);

  const login = useCallback(async (tokens: Tokens, nextUser?: User | null) => {
    localStorage.setItem("token", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);
    setToken(tokens.access);

    saveUser(nextUser ?? (await fetchMe()));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    setToken(null);
    saveUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(token), login, logout }),
    [user, token, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
