import { LocalDate } from './local-date';

export interface Attore
{
  id?: number;
  nome: string;
  cognome: string;
}

export interface Regista
{
  id?: number;
  nome: string;
  cognome: string;
}

export interface Film
{
  id?: number;
  titolo: string;
  genere: string;
  durata: number;
  annoUscita: number;
  attori?: Attore[];
  regista?: Regista;
}

export interface Sala
{
  id?: number;
  nome: string;
  capienza: number;
  usufruibile: boolean;
}

export interface Spettacolo
{
  id?: number;
  dataOra: string;
  film: Film;
  sala: Sala;
  prezzoBaseBiglietto: number;
}

export interface SpettacoloCreationRequest
{
  dataOra: string;
  prezzoBaseBiglietto: number;
  salaId: number;
  filmId: number;
}

export interface SpettacoloUpdateRequest
{
  dataOra?: string;
  prezzoBaseBiglietto?: number;
  salaId?: number;
  filmId?: number;
}

export interface FilmConSpettacoli
{
  film: Film;
  spettacoli: Spettacolo[];
}

export interface ModificaPrezzoBigliettoRequest
{
  spettacoloId: number;
  nuovoPrezzo: number;
}
