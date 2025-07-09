export interface MergeAutomobile
{
  id?: number;
  marca: string;
  modello: string;
  targa: string;
  prezzo: number;
  paths?: string[];
}

export interface FotoRequest
{
  targa: string;
  path: string;
}
