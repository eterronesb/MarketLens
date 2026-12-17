import type { AuthState, AuthAction } from "../types/auth";

export const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  refreshToken: null,
};

export function authReducer(
  state: AuthState,
  action: AuthAction
): AuthState {
  switch (action.type) {
    case "LOGIN_SUCCESS": {
        const { accessToken, refreshToken, ...user } = action.payload;
        return {
            isAuthenticated: true,
            user,
            token: accessToken,
            refreshToken,
        };
    }
    case "LOGOUT":
        return initialAuthState;
    default:
        return state;
    }
}