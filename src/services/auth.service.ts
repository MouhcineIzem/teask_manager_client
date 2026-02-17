import { api } from '../lib/axios.ts';
import { AuthResponse, User } from "../types";


export const authService = {
    async register(email: string, password: string, name: string): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/register', {
            email,
            password,
            name,
        });
        return response.data;
    },

    async login(email: string, password: string) : Promise<AuthResponse>{
        const response = await api.post<AuthResponse>('/auth/login', {
            email,
            password,
        });
        return response.data;
    },

    async getMe(): Promise<User> {
        const response = await api.get<User>('/auth/me');
        return response.data;
    },

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getToken(): string | null {
        return localStorage.getItem('token');
    },

    setToken(token: string): void {
        return localStorage.setItem('token', token);
    },

    getUser(): User | null {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    setUser(user: User): void {
        localStorage.setItem('user', JSON.stringify(user));
    },
};