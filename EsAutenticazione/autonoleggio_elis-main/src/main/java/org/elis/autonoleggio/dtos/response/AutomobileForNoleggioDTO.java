package org.elis.autonoleggio.dtos.response;

import lombok.Data;

@Data
public class AutomobileForNoleggioDTO {
    private long idAutomobile;
    private String marca;
    private String modello;
    private String targa;
    private double prezzo;
}
