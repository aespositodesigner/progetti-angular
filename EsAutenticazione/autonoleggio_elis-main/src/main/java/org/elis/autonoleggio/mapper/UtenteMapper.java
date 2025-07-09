package org.elis.autonoleggio.mapper;

import org.elis.autonoleggio.dtos.response.UtenteDTO;
import org.elis.autonoleggio.entities.Utente;
import org.springframework.stereotype.Component;

@Component
public class UtenteMapper {

    public UtenteDTO toUtenteDTO(Utente utente) {
        if(utente == null) {return null;}
        UtenteDTO utenteDTO = new UtenteDTO();
        utenteDTO.setCognome(utente.getCognome());
        utenteDTO.setNome(utente.getNome());
        utenteDTO.setUsername(utente.getUsername());
        return utenteDTO;
    }
}
