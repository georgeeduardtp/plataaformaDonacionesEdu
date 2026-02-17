export type Donacion = {
  idDonacion: string;
  //idCampana: number;
  importe: number;
  fecha: string;
  metodoPago: 'TARJETA' | 'PAYPAL' | 'TRANSFERENCIA';
  nombreDonante: string;
  emailDonante: string;
  mensaje: string;
};

export type donacionesPorDia = {
    fecha: string;
    totalRecaudado: number;
    numeroDonaciones: number;
};
