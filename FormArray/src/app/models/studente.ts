import {Esame} from "./esame";

export interface Studente
{
  id : number;
  nome : string;
  cognome : string;
  matricola : string;
  email : string;
  esamiSvolti : Esame[];
}
