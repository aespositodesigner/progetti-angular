export interface CommentoDTO
{
  id?: number;
  contenuto: string;
  dataCreazione?: string;
  autoreUsername?: string;
  idRecensione: number;
  idCommentoPadre?: number;
}
