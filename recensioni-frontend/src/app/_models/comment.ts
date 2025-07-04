export interface CommentoDTO
{
  id?: number;
  contenuto: string;
  dataCreazione?: Date | string;
  autoreUsername?: string;
  idRecensione: number;
  idCommentoPadre?: number;
}
