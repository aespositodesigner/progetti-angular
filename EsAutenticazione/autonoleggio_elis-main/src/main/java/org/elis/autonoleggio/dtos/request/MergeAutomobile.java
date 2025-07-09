package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class MergeAutomobile {

    @NotBlank(message = "La marca non può essere vuota")
    private String marca;

    @NotBlank(message = "Il modello non può essere vuoto")
    private String modello;

    @NotBlank(message = "La targa non può essere vuota")
    private String targa;

    @Min(value = 1, message = "Il prezzo deve essere almeno 1")
    private long prezzo;

    private List<String>paths;

}
