import {AutomobileForNoleggioDTO} from "./automobile-for-noleggio";

export interface AutomobileDTO
{
  id?: number;
  marca: string;
  modello: string;
  targa: string;
  prezzo: number;
  foto?: string[];
}

export interface DisponibilitaDTO
{
  targa: string;
  giorniDisponibili: boolean[];
}

export interface MessageDTO {
  code: number;

  message: string;
}

export interface DateControllerRequest
{
  dataInizio: string;
  dataFine: string;
}

export interface UtenteDTO
{
  id: number;
  nome: string;
  cognome: string;
  username: string;
}

export interface NoleggioDTO
{
  idNoleggio: number;
  dataInizio: string;
  dataFine: string;
  prezzo: number;
  automobileDTO: AutomobileForNoleggioDTO;
  utente: UtenteDTO;
}
