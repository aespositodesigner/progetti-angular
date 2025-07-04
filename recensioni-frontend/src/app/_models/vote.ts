export interface VotoRecensioneDTO
{
  id?: number;
  utile: boolean;
  dataVoto?: Date | string;
  idUtente?: number;
  idRecensione: number;
}
