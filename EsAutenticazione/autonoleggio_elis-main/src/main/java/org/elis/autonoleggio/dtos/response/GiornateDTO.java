package org.elis.autonoleggio.dtos.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GiornateDTO {
    private int numero;
    private boolean disponibile;
}
