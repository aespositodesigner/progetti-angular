export interface CategoriaProdotto
{
  id?: number;
  nome?: string;
  descrizione?: string;
}

export interface ProdottoMenu
{
  id?: number;
  nome: string;
  prezzo: number;
  categoria?: CategoriaProdotto;
  urlImmagine?: string;
  disponibile?: boolean;
  quantitaDisponibile?: number;
  descrizione: string;
}
