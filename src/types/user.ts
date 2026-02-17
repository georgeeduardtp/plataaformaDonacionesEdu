export type User = {
  id: number;
  usuario: string;
  contrasena: string;
  rol: string;
};
export type UserLogin = {
  usuario: string;
  contrasena: string;
};