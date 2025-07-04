export type Ruolo = 'ADMIN' | 'IMPIEGATO' | 'CLIENTE';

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
