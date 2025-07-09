import {MergeNoleggio} from "../merge-noleggio";

export interface EditAutomobile extends MergeAutomobile {
  id: number;
}

export interface FindDisponibilitaRequest
{
  targa: string;
  mese: number;
}

export interface FotoRequest
{
  path: string;
  targa: string;
}

export interface MergeAutomobile
{
  marca: string;
  modello: string;
  targa: string;
  prezzo: number;
  paths?: string[];
}

export interface UpdateNoleggio extends MergeNoleggio
{
  id: number;
}
