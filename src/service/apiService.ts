import { authService } from "./authService";



const BASE_URL = 'http://localhost:3001/api'; // Tu URL base (privada o pública)

interface ApiOptions extends RequestInit {
    accessToken?: string | null; 
}

export const apiFetch = async (endpoint: string, options: ApiOptions = {}) => {
   
    const {accessToken, ...fetchOptions} = options;

    
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...fetchOptions.headers, //estos son header extras que se puedan pasar
    };

    
    if (accessToken) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (headers as any)['Authorization'] = `Bearer ${accessToken}`;
    }

    
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...fetchOptions,
        headers,
    });

    
    if (response.status === 401) {
        authService.logout();
        throw new Error('Sesión expirada. Por favor, ingresa nuevamente.');
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
};