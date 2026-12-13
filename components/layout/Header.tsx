"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import styles from "./Header.module.css";

export default function Header() {
  const { state } = useAuth();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          MarketLens
        </Link>

        <div className={styles.links}>
          <Link href="/">Catálogo</Link>

          {state.isAuthenticated ? (
            <span className={styles.user}>
              Hola, {state.user?.firstName}
            </span>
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