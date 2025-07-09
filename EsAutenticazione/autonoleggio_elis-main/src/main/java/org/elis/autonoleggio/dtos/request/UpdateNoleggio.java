package org.elis.autonoleggio.dtos.request;

import lombok.Data;
import lombok.EqualsAndHashCode;

@EqualsAndHashCode(callSuper = true)
@Data
public class UpdateNoleggio extends MergeNoleggio {
    private long id;
}
