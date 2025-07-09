package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class DateControllerRequest {
    @NotNull(message = "devi inserire una data di inizio")
    @FutureOrPresent(message = "non puoi mettere date passate")
    private LocalDate dataInizio;
    @NotNull(message = "devi inserire una data di fine")
    @FutureOrPresent(message = "non puoi mettere date passate")
    private LocalDate dataFine;
}
