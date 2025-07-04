import {Ruolo} from "./user";

export interface AuthResponseDTO {
  token: string;
  username: string;
  ruolo: Ruolo;
}

export interface LoginRequestDTO {
  username: string;
  password: string;
}

export interface RichiestaRegistrazioneDTO {
  username: string;
  password: string;
  email: string;
  nome: string;
  cognome: string;
}
