import type {
  LoginCredentials,
  LoginResponse,
} from "@/types/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error(
      response.status === 400 || response.status === 401
        ? "Usuario o contraseña incorrectos"
        : "No se pudo iniciar sesión"
    );
  }

  return response.json();
}