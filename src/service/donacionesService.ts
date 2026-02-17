
import type { Donacion } from "../types/donacion";


const baseUrlApi:string = "http://localhost:3001/api/public";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));



export const realizarDonacion = async (idCampana: string, importe: number, metodoPago: 'TARJETA' | 'PAYPAL' | 'TRANSFERENCIA', nombreDonante: string, emailDonante: string, mensaje: string) : Promise<Donacion> => {
    // Validación de importe negativo
    if (importe <= 0) {
        throw new Error('El importe de la donación debe ser mayor a 0');
    }
    
    await sleep(500);
    const response = await fetch(`${baseUrlApi}/campanas/${idCampana}/donaciones`,
    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            idCampana,
            importe,
            metodoPago,
            nombreDonante,
            emailDonante,
            mensaje
        })
    });
    const donacion: Donacion = await response.json();
    return donacion;
}