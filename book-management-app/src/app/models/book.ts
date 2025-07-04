import {Author} from "./author";

export interface Book
{
  id: number | null;
  titolo: string;
  trama?: string;
  casaEditrice: string;
  autore: Author;
  prezzo: number;
}
