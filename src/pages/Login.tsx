import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { getApiError } from "../api/errors";

export default function Login (){
    const { login, isAuthenticated } = useAuth();
    const location = useLocation();

    // Página de origem (ou "/" se não houver)
    const from = 
        (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? "/";

    const [usernameOrEmail, setUsernameOrEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    
    // Já logado (ou login recém-concluído): vai para a página de origem
    if (isAuthenticated) return <Navigate to={from} replace />;

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            await login(usernameOrEmail.trim(), password);
        } catch (err) {
            setError(getApiError(err).message);
        }finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Entrar</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Usuário ou e-mail
                    <input 
                        value={usernameOrEmail}
                        onChange={(e) => setUsernameOrEmail(e.target.value)}
                        autoComplete="username"
                        required 
                    />
                </label>
                <label>
                    Senha
                    <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </label>
                {error && <p role="alert">{error}</p>}
                <button type="submit" disabled={loading}>
                    {loading ? "Entrando..." : "Entrar"}
                </button>
            </form>
            <p>
                Não tem conta? <Link to={"/register"}> Cadastra-se</Link>
            </p>
        </main>
    );
}