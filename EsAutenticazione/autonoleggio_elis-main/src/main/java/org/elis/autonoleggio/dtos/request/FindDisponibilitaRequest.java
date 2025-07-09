package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class FindDisponibilitaRequest {

    @NotBlank(message = "devi inserire una targa")
    private String targa;
    @Min(value = 0,message = "non esistono mesi minori di 0")
    @Max(value = 11 ,message = "non esistono mesi maggiori di 11")
    private int mese;

}
