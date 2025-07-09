export interface User
{
  id?: number;
  nome?: string;
  cognome?: string;
  ruolo: number;
  sub: string;
  iat: number;
  exp: number;
  roles?: string[];
}
