import { apiFetch } from "./apiService";
import { authService } from "./authService";
import type { Campana, CampanaMetricas } from "../types/campana";
import type { Donacion } from "../types/donacion";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Tipos para manejo de errores
export interface ServiceError {
    message: string;
    type: 'validation' | 'network' | 'server' | 'auth';
    field?: string;
}

// Función para crear errores personalizados
const createServiceError = (message: string, type: ServiceError['type'], field?: string): ServiceError => ({
    message,
    type,
    field
});

// Validaciones centralizadas
const validateCampanaData = (nombre: string, descripcion: string, objetivoRecaudacion: number): ServiceError | null => {
    if (!nombre.trim()) {
        return createServiceError('El nombre de la campaña es obligatorio', 'validation', 'nombre');
    }
    
    if (nombre.length < 3) {
        return createServiceError('El nombre debe tener al menos 3 caracteres', 'validation', 'nombre');
    }
    
    if (!descripcion.trim()) {
        return createServiceError('La descripción es obligatoria', 'validation', 'descripcion');
    }
    
    if (objetivoRecaudacion <= 0) {
        return createServiceError('El objetivo de recaudación debe ser mayor a 0', 'validation', 'objetivoRecaudacion');
    }
    
    
    return null;
};



export const getMisCampanas = async (): Promise<Campana[]> => {
    const token = authService.getToken();
    
    try{
        const result = await apiFetch('/campanas', {
            method: 'GET',
            accessToken: token
        });
        return result;
    }catch (error) {
        console.error("Error en getMisCampanas:", error);
        throw error;
    }
    
};

export const getMisCampanasById = async (idCampana: string): Promise<Campana> => {
    const token = authService.getToken();
    try{
        const result = await apiFetch(`/campanas/${idCampana}`, {
            method: 'GET',
            accessToken: token
        });
        return result;
    }catch (error) {
        console.error("Error en getMisCampanasById:", error);
        throw error;
    }
};

export const editCampana = async (idCampana: string, nombre: string, descripcion: string, objetivoRecaudacion: number, estado: 'ACTIVA' | 'FINALIZADA', fechaFinalizacion: string | null) : Promise<Campana> => {
    // Validación antes de enviar al servidor
    const validationError = validateCampanaData(nombre, descripcion, objetivoRecaudacion);
    if (validationError) {
        throw new Error(validationError.message);
    }
    
    await sleep(500);
    const token = authService.getToken();
    
    try {
        const result = await apiFetch(`/campanas/${idCampana}`, {
            method: 'PUT',
            accessToken: token,
            body: JSON.stringify({
                nombre,
                descripcion,
                objetivoRecaudacion,
                estado,
                fechaFinalizacion
            })
        });
        return result;
    } catch (error: unknown) {
        console.error("Error en editCampana:", error);
        
        //uso esta seccion para errores de api porque los errores de validacion ya los controlo antes
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number };
            if (apiError.status === 401) {
                throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
            }
            if (apiError.status === 403) {
                throw new Error('No tienes permisos para editar esta campaña.');
            }
            if (apiError.status === 404) {
                throw new Error('La campaña no existe o ha sido eliminada.');
            }
            if (apiError.status >= 500) {
                throw new Error('Error del servidor. Inténtalo más tarde.');
            }
        }
        
        throw new Error('Error al comunicarse con el servidor.');
    }
};

export const finalizarCampana = async (idCampana: string): Promise<{id: string, estado: 'FINALIZADA', fechaFinalizacion: string}> => {
    await sleep(500);
    const token = authService.getToken();
    
    try {
        const result = await apiFetch(`/campanas/${idCampana}/finalizar`, {
            method: 'POST',
            accessToken: token
        });
        return result;
    } catch (error) {
        console.error("Error en finalizarCampana:", error);
        throw error;
    }
};

export const crearCampana = async (nombre: string, descripcion: string, objetivoRecaudacion: number): Promise<Campana> => {
    // Validación antes de enviar al servidor
    const validationError = validateCampanaData(nombre, descripcion, objetivoRecaudacion);
    if (validationError) {
        throw new Error(validationError.message);
    }
    
    await sleep(500);
    const token = authService.getToken();
    
    try {
        const result = await apiFetch('/campanas', {
            method: 'POST',
            accessToken: token,
            body: JSON.stringify({
                nombre,
                descripcion,
                objetivoRecaudacion
            })
        });
        return result;
    } catch (error: unknown) {
        console.error("Error en crearCampana:", error);
        
        // Transformar errores de API en mensajes útiles
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number };
            if (apiError.status === 401) {
                throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
            }
            if (apiError.status === 403) {
                throw new Error('No tienes permisos para crear campañas.');
            }
            if (apiError.status >= 500) {
                throw new Error('Error del servidor. Inténtalo más tarde.');
            }
        }
        throw new Error('Error al comunicarse con el servidor.');
    }
};

export const getMetricasCampana = async (idCampana: string): Promise<CampanaMetricas> => {
    const token = authService.getToken();
    try{
        const result = await apiFetch(`/campanas/${idCampana}/metricas`, {
            method: 'GET',
            accessToken: token
        });
        return result;
    }catch (error) {
        console.error("Error en getMetricasCampana:", error);
        throw error;
    }
};

export const getDonacionesPorDiaCampana = async (idCampana: string): Promise<{fecha: string,totalRecaudado: number, numeroDonaciones: number}[]> => {
    const token = authService.getToken();
    try{
        const result = await apiFetch(`/campanas/${idCampana}/donaciones-por-dia`, {
            method: 'GET',
            accessToken: token
        });
        return result;
    }catch (error) {
        console.error("Error en getDonacionesPorDiaCampana:", error);
        throw error;
    }
};

export const donacionesRecientesCampana = async (idCampana: string): Promise<Donacion[]> => {
    const token = authService.getToken();
    try{
        const result = await apiFetch(`/campanas/${idCampana}/donaciones`, {
            method: 'GET',
            accessToken: token
        });
        return result;
    }catch (error) {
        console.error("Error en donacionesRecientesCampana:", error);
        throw error;
    }
};
