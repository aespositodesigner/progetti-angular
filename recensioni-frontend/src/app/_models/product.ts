export interface ProdottoDTO
{
  id?: number;
  nome: string;
  descrizione: string;
  prezzo: number;
  disponibile: boolean;
  immagineUrl?: string;
  categoria: string;
  produttore?: string;
  dataAggiunta?: Date | string;
  punteggioMedio?: number;
  numeroRecensioni?: number;
}
