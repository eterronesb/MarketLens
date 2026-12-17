"use client";

import {useState, type FormEvent} from "react";
import {useRouter} from "next/navigation";
import {useAuth} from "@/hooks/useAuth";
import {loginUser} from "@/services/authService";
import styles from "./LoginForm.module.css";

export default function LoginForm() {
    const router = useRouter();
    const {dispatch} = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError("");

        try {
            const user = await loginUser({username, password});

            dispatch({
                type: "LOGIN_SUCCESS",
                 payload: user,
            });

            router.replace("/");
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Error al iniciar sesion. Por favor, inténtalo de nuevo."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <h1>Iniciar sesión</h1>
            <p className={styles.subtitle}>
                Ingresa tus credenciales para acceder a tu cuenta.
            </p>
            <div className={styles.field}>
                <label htmlFor="username">Usuario</label>
                <input
                    id="username"
                    type="text"
                    placeholder="Usuario"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="password">Contraseña</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Introduce tu contraseña"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            <button type="submit" disabled={loading}>
                {loading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
        </form>
    );
}