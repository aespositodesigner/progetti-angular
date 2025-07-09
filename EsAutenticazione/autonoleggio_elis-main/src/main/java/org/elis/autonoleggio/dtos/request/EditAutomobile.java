package org.elis.autonoleggio.dtos.request;

import jakarta.validation.constraints.Min;
import lombok.Data;
import lombok.EqualsAndHashCode;
@EqualsAndHashCode(callSuper = true)
@Data
public class EditAutomobile extends MergeAutomobile{

    @Min(value = 1, message = "L'id non può essere minore o uguale a 0")
    private long id;
}
