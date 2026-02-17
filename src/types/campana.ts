export type Campana = {
  id: string;
  owner_user_id: number;
  nombre: string;
  descripcion: string;
  objetivoRecaudacion: number;
  estado: 'ACTIVA' | 'FINALIZADA';
  recaudado: number;
  fechaCreacion: string;
  fechaFinalizacion: string | null;
};

export type CampanaDetail = {
  id: string;
  nombre: string;
  descripcion: string;
  objetivoRecaudacion: number;
  recaudado: number;
  estado: 'ACTIVA' | 'FINALIZADA';
  fechaFinalizacion: string | null;

}

export type CampanaResume = {
  id: string;
  nombre: string;
  objetivoRecaudacion: number;
  recaudado: number;
  estado: 'ACTIVA' | 'FINALIZADA';
  fechaFinalizacion: string | null;
}

export type CampanaMetricas = {
  totalRecaudado: number;
  numeroDonaciones: number;
  donacionMedia: number;
};