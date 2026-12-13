"use client";

import {
    createContext,
    useReducer,
    type ReactNode,
    type Dispatch,
} from "react";

import type { AuthState, AuthAction } from "../types/auth";
import { authReducer, initialAuthState } from "./authReducer";

interface AuthContextType {
    state: AuthState;
    dispatch: Dispatch<AuthAction>;
}

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [state, dispatch] = useReducer(
        authReducer,
        initialAuthState
    );

    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
}