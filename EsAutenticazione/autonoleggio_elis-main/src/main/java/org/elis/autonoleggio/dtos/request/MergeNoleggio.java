package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MergeNoleggio
{
    @FutureOrPresent(message = "La data di inizio deve essere futura")
    @NotNull(message = "La data di inizio non può essere vuota")
    private LocalDate dataInizio;

    @FutureOrPresent(message = "La data di fine deve essere futura")
    @NotNull(message = "La data di fine non può essere vuota")
    private LocalDate dataFine;

    @NotBlank(message = "devi inserire la targa")
    private String targa;

}
