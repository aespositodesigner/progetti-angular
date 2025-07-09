export interface AutomobileDTO
{
  marca: string;
  modello: string;
  targa: string;
  prezzo: number;
  foto?: string[];
}

export interface AutomobileForNoleggioDTO
{
  idAutomobile: number;
  marca: string;
  modello: string;
  targa: string;
  prezzo: number;
}

export interface DisponibilitaDTO
{
  targa: string;
  elencoGiorni?: GiornateDTO[];
}

export interface DoubleAttributeDTO
{
  campo: string;
  errore: string;
}

export interface GiornateDTO
{
  numero: number;
  disponibile: boolean;
}


export interface MessageDTO
{
  message?: DoubleAttributeDTO[];
  data?: string; // o Date se converti
}


export interface NoleggioDTO
{
  idNoleggio: number;
  dataInizio: string; // o Date
  dataFine: string; // o Date
  prezzo: number;
  automobileDTO: AutomobileForNoleggioDTO;
  utente: UtenteDTO;
}

export interface UtenteDTO
{
  nome: string;
  cognome: string;
  username: string;
}
