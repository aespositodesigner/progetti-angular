package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "La password non può essere vuota")
    private String password;
    @NotNull(message = "Lo username non può essere null")
    @Email(message = "Lo username deve essere una mail")
    private String username;

}
