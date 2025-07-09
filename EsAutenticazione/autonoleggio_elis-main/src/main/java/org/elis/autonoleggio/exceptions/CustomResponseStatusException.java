package org.elis.autonoleggio.exceptions;

import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.http.HttpStatus;

@EqualsAndHashCode(callSuper = true)
@Data
public class CustomResponseStatusException extends RuntimeException {
    private HttpStatus status;
    private String campo;

    public CustomResponseStatusException(HttpStatus status,String campo,String message){
        super(message);
        this.status=status;
        this.campo=campo;
    }



}
