import type { User } from "./user";

export type LoginResponse = {
    accessToken: string;
    usuario: User;
};

export type LoginRequest = {
    usuario: string;
    contrasena: string;
};