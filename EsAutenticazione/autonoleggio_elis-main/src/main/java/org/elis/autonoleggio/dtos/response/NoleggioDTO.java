package org.elis.autonoleggio.dtos.response;

import lombok.Data;

import java.time.LocalDate;

@Data
public class NoleggioDTO
{
    private long idNoleggio;
    private LocalDate dataInizio;
    private LocalDate dataFine;
    private double prezzo;
    private AutomobileForNoleggioDTO automobileDTO;
    private UtenteDTO utente;

}
