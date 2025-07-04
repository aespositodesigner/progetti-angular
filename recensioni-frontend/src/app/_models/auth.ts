import {Ruolo} from "./user";

export interface AuthResponseDTO
{
  token: string;
  username: string;
  ruolo: string;
}

export interface LoginRequestDTO
{
  username: string;
  password: string;
}

export interface RichiestaRegistrazioneDTO
{
  username: string;
  password: string;
  email: string;
  nome: string;
  cognome: string;
}

export interface UtenteResponseDTO
{
  id: number;
  username: string;
  email: string;
  nome: string;
  cognome: string;
  dataRegistrazione: string;
  ruolo: Ruolo;
}

export interface UtenteUpdateRequestDTO
{
  nome?: string;
  cognome?: string;
  email?: string;
  newPassword?: string;
  username?: string;
  ruolo?: string;
}

export interface UtenteCreateRequestDTO
{
  username: string;
  email: string;
  password: string;
  nome?: string;
  cognome?: string;
  ruolo?: string;
}
