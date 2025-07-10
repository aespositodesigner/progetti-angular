import {LocalDate} from "./local-date";

export interface Ruolo
{
  nome: string;
}

export interface RegistrationRequest
{
  username: string;
  password: string;
  nome: string;
  cognome: string;
  dataNascita: LocalDate;
  ruolo: Ruolo;
}

export interface UserCreateRequest
{
  nome: string;
  cognome: string;
  username: string;
  dataNascita: LocalDate;
  ruolo: string;
  password?: string;
}

export interface UserResponse
{
  id: number;
  nome: string;
  cognome: string;
  username: string;
  dataNascita: LocalDate;
  ruolo: string;
}

export interface UserUpdateRequest
{
  id: number;
  nome?: string;
  cognome?: string;
  username?: string;
  dataNascita?: LocalDate;
  ruolo?: string;
  password?: string;
}

export interface User
{
  id?: number;
  nome: string;
  cognome: string;
  username: string;
  dataNascita: LocalDate;
  ruolo: string;
  password?: string;
}

export interface Admin extends User
{
  dipartimento?: string;
  privilegi?: string[];
}

export interface Cliente extends User
{
  tesseraFedelta?:
    {
    id?: number;
    punti?: number;
  };
}

export interface Impiegato extends User
{
  matricola?: string;
  ufficio?: string;
}
