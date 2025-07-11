import { LocalDate } from './local-date';

export interface Ruolo
{
  nome: string;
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
  password: string;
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

export interface UserProfile
{
  id?: number;
  nome?: string;
  cognome?: string;
  username?: string;
  dataNascita?: LocalDate;
  ruolo?: string;
}

export interface AdminResponse extends UserResponse
{
  dipartimento?: string;
  privilegi?: string[];
}

export interface AdminCreateRequest extends UserCreateRequest
{
  dipartimento?: string;
  privilegi?: string[];
}

export interface AdminUpdateRequest extends UserUpdateRequest
{
  dipartimento?: string;
  privilegi?: string[];
}

export interface ClienteResponse extends UserResponse
{
  tesseraFedelta?: TesseraFedelta;
}

export interface ClienteCreateRequest extends UserCreateRequest
{
  tesseraFedelta?: TesseraFedelta;
}

export interface ClienteUpdateRequest extends UserUpdateRequest
{
  tesseraFedelta?: TesseraFedelta;
}

export interface ImpiegatoResponse extends UserResponse
{
  matricola?: string;
  ufficio?: string;
}

export interface ImpiegatoCreateRequest extends UserCreateRequest
{
  matricola?: string;
  ufficio?: string;
}

export interface ImpiegatoUpdateRequest extends UserUpdateRequest
{
  matricola?: string;
  ufficio?: string;
}

export interface TesseraFedelta
{
  id?: number;
  codiceTessera?: string;
  punti?: number;
  dataEmissione?: LocalDate;
  idCliente?: number;
  usernameCliente?: string;
}
