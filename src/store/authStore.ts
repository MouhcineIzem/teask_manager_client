import { create } from 'zustand';
import { User } from '../types';
import { authService } from "../services/auth.service.ts";

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setAuth: (user: User, token: string) => void;
    logout: () => void;
    initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,

    setAuth: (user, token) => {
        authService.setToken(token);
        authService.setUser(user);
        set({ user, token, isAuthenticated: true });
    },

    logout: () => {
        authService.logout();
        set({ user: null, token: null, isAuthenticated: false });
    },

    initialize: () => {
        const token = authService.getToken();
        const user = authService.getUser();

        if (token && user) {
            set({ user, token, isAuthenticated: true, isLoading: false });
        } else {
            set({ isLoading: false });
        }
    },
}));