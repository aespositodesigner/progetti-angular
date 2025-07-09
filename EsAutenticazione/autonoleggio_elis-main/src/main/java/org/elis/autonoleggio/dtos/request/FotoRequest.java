package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class FotoRequest {
    @NotBlank(message = "deve contenere un path")
    private String path;
    @NotBlank(message = "deve contenere una targa")
    private String targa;
}
