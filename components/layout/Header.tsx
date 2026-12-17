"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import styles from "./Header.module.css";

export default function Header() {
  const router = useRouter();
  const { state, dispatch } = useAuth();

  function handleLogout() {
    dispatch({ type: "LOGOUT" });
    router.replace("/login");
  }

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          MarketLens
        </Link>

        <div className={styles.links}>
          <Link href="/">Catálogo</Link>

          {state.isAuthenticated ? (
            <>
              <span className={styles.user}>
                Hola, {state.user?.firstName}
              </span>

              <button
                type="button"
                className={styles.button}
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link href="/login" className={styles.button}>
              Iniciar sesión
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}