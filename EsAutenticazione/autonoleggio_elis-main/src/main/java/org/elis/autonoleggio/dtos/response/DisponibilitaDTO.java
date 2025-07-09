package org.elis.autonoleggio.dtos.response;

import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
public class DisponibilitaDTO {
    private String targa;
    private List<GiornateDTO> elencoGiorni;

    public void addGiorno(int giorno,boolean disponibile){
        if(elencoGiorni==null)elencoGiorni=new ArrayList<>();
        elencoGiorni.add(new GiornateDTO(giorno,disponibile));
    }
}
