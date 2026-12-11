import { useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { getApiError } from "../api/errors";

export default function Register() {
    const { register, isAuthenticated } = useAuth();

    const [username, setUsername] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [picture, setPicture] = useState<File | undefined>();
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setfieldErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    if(isAuthenticated) return <Navigate to="/" replace />;

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setfieldErrors({});
        setLoading(true);
        try {
            await register({
                username: username.trim(),
                fullName: fullName.trim() || undefined,
                email: email.trim(),
                password,
                profilePicture: picture,
            });
        }catch (err) {
            const apiError = getApiError(err);
            setError(apiError.message);
            setfieldErrors(apiError.details);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Criar conta</h1>
            <form onSubmit={handleSubmit}> 
                <label>
                    Usuário
                    <input 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required
                    />
                    {fieldErrors.username && <small role="alert">{fieldErrors.username}</small>}
                </label>
                <label>
                    Nome completo (opcional)
                    <input 
                        value={fullName} 
                        onChange={(e) => setFullName(e.target.value)} 
                    />
                    {fieldErrors.fullName && <small role="alert">{fieldErrors.fullName}</small>}
                </label>
                <label>
                    E-mail
                    <input 
                        type="email" 
                        value={email} onChange={(e) => setEmail(e.target.value)} required 
                    />
                    {fieldErrors.email && <small role="alert">{fieldErrors.email}</small>}
                </label>
                <label>
                    Senha (mínimo 8 caracteres)
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                    {fieldErrors.password && <small role="alert">{fieldErrors.password}</small>}
                </label>
                <label>
                    Foto de perfil (opcional)
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setPicture(e.target.files?.[0])}
                    />
                </label>
                {error && <p role="alert">{error}</p>}
                <button type="submit" disabled={loading}>
                    {loading ? "Criando..." : "Criar conta"}
                </button>
            </form>
            <p>
                Já tem conta? <Link to="/login">Entrar</Link>
            </p>
        </main>
    );
}