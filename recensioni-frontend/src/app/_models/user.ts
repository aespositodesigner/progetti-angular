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
