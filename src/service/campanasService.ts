import type { Campana } from "../types/campana";


const baseUrlApi:string = "http://localhost:3001/api";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getCampanas = async () : Promise<Campana[]> => {
    await sleep(500);
    const response = await fetch(`${baseUrlApi}/public/campanas`,
    {
        method: 'GET',
    });
    const campanas: Campana[] = await response.json();
    return campanas;
}

export const getCampanaById = async (id: string) : Promise<Campana> => {
    await sleep(500);

    const response = await fetch(`${baseUrlApi}/public/campanas/${id}`,
    {
        method: 'GET',
    });
    const campana: Campana = await response.json();
    return campana;
}

export const calculoProgreso = (recaudado: number, objetivo: number) : number => {
    if (objetivo === 0) return 0;
    return Math.min((recaudado / objetivo) * 100);
}