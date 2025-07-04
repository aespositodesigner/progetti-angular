export interface RecensioneDTO
{
  id?: number;
  idProdotto?: number;
  titolo: string;
  contenuto: string;
  valutazione: number;
  approvata: boolean;
  autoreUsername: string;
  idAutore?: number;
  dataCreazione: Date | string;
  dataUltimaModifica?: Date | string;
}
