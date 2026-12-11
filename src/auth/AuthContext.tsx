import { createContext, useContext, useState, type ReactNode } from "react";
import { loginRequest, registerRequest, type RegisterInput } from "../api/auth";
import type { SessionUser } from "../types/api";

interface AuthContextValue {
    user: SessionUser | null;
    isAuthenticated: boolean;
    login: (usernameOrEmail: string, password: string) => Promise<void>;
    register: (input: RegisterInput) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = "token";
const USER_KEY = "user";

// Recuperar a sessão ao abrir/recarregar a página
function loadStoredUser(): SessionUser | null {
    const token = localStorage.getItem(TOKEN_KEY);
    const raw = localStorage.getItem(USER_KEY);

    if(!token || !raw) return null;

    try {
        return JSON.parse(raw) as SessionUser;
    }catch {
        return null;
    }
}

export function AuthProvider({ children }: {children: ReactNode}) {
    const [user, setUser] = useState<SessionUser | null>(loadStoredUser);
    
    async function login(usernameOrEmail: string, password: string) {
        const res = await loginRequest({ usernameOrEmail, password });
        const sessionUser: SessionUser = {
            userId: res.userId,
            username: res.username,
            email: res.email,
        };

        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
    }

    async function register(input: RegisterInput) {
        await registerRequest(input);
        await login(input.username, input.password); 
    }

    function logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated: user !== null, login, register, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if(!ctx) throw new Error("useAuth deve ser usado dentro de <AuthProvider>");
    return ctx;
}