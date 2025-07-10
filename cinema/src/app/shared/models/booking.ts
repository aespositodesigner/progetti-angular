import {Spettacolo} from "./movie";
import {User} from "./user";

export interface PrenotazioneMenuRequest
{
  idUtente: number;
  idProdottoMenu: number;
  quantita: number;
}

export interface Biglietto
{
  id?: number;
  spettacolo: Spettacolo;
  prezzo: number;
  cliente: User;
  scontoApplicato?: boolean;
}

export interface Ordine
{
  id?: number;
  dataOrdine: string;
  cliente: User;
  biglietti: Biglietto[];
  prodottiMenu: ProdottoMenuOrdine[];
  totale: number;
}

export interface ProdottoMenu
{
  id?: number;
  descrizione: string;
  prezzo: number;
}

export interface ProdottoMenuOrdine
{
  prodotto: ProdottoMenu;
  quantita: number;
  subtotale: number;
}

