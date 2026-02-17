import type { LoginResponse } from "../types/login";
import type { User, UserLogin } from "../types/user";


const baseUrlApi:string = "http://localhost:3001/api";



export const authService = {

    // Función de Login
    async login(credentials: UserLogin): Promise<LoginResponse> {
        
        const response = await fetch(`${baseUrlApi}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            // Intentamos leer el mensaje, si falla devolvemos objeto vacío
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Error al iniciar sesión');
        }

        const data: LoginResponse = await response.json();

        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.usuario));

        return data;

    },

    // Función de Logout
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/'; 
    },

    // Función para saber si hay alguien logueado actualmente(al final no la he usado)
    getCurrentUser(): User | null {
        const userStr = localStorage.getItem('user');
        if (!userStr) return null;
        try {
            return JSON.parse(userStr) as User;
        } catch {
            return null;
        }
    },

    // Función para obtener el token
    getToken(): string | null {
        return localStorage.getItem('token');
    }
};