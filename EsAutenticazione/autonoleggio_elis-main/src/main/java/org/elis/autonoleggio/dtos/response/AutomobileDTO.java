package org.elis.autonoleggio.dtos.response;

import lombok.Data;

import java.util.List;

@Data
public class AutomobileDTO {
    private String marca;
    private String modello;
    private String targa;
    private double prezzo;
    private List<String> foto;
}
