import {UtenteDTO} from "./utente";
import {MergeNoleggio} from "./merge-noleggio";
import {AutomobileForNoleggioDTO} from "./automobile-for-noleggio";

export interface Noleggio
{
  idNoleggio: number;
  dataInizio: string;
  dataFine: string;
  prezzo: number;
  approvato: boolean;
  automobileDTO: AutomobileForNoleggioDTO;
  utente: UtenteDTO;

}

export interface UpdateNoleggio extends MergeNoleggio
{
  id: number;
}

export interface MessageDTO
{
  message: string;
}
