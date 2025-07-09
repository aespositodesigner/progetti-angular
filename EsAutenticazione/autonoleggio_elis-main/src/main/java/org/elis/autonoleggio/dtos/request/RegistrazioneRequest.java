package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RegistrazioneRequest(@NotBlank(message = "La password non può essere vuota") String nome,
                                   @NotBlank(message = "La password non può essere vuota") String cognome,
                                   @NotNull(message = "Lo username non può essere null") @Email(message = "Lo username deve essere una mail") String email,
                                   @NotBlank(message = "La password non può essere vuota") String password,
                                   @NotBlank(message = "La password di conferma non può essere vuota") String passwordConfirm) {
}
