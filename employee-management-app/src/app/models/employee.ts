export interface Employee
{
  id: number;
  nome: string;
  cognome: string;
  codiceFiscale: string;
  dataNascita: string;
  indirizzo: string;
  citta: string;
  provincia: string;
  cap: string;
  mansione: string;
  iban: string;
  immagineProfiloUrl?: string;
  note?: string;
}
