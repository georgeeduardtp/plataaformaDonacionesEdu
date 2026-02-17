import { apiFetch } from "./apiService";
import { authService } from "./authService";

export const getPanelData = async () => {
    // Obtener el token usando tu authService
    const token = authService.getToken();
    
    try {
        // Usar tu apiFetch personalizado con el token
        const result = await apiFetch('/metricas/resumen', {
            method: 'GET',
            accessToken: token
        });
        
        console.log("Petición exitosa:", result);
        return result;
    } catch (error) {
        console.error("Error en getPanelData:", error);
        throw error;
    }
};

export const getDonacionesPorDia = async () => {
    const token = authService.getToken();
    try {
        const result = await apiFetch('/metricas/donaciones-por-dia', {
            method: 'GET',
            accessToken: token
        });
        console.log("Petición exitosa:", result);
        return result;
    } catch (error) {
        console.error("Error en getDonacionesPorDia:", error);
        throw error;
    }
};

export const formatCurrency = (amount: number, locale: string = 'es-ES', currency: string = 'EUR'): string => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        useGrouping: true,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}