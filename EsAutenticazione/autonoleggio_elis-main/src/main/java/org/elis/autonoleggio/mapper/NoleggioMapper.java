package org.elis.autonoleggio.mapper;

import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Noleggio;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class NoleggioMapper
{
    public final AutomobileMapper automobileMapper;
    public final UtenteMapper utenteMapper;

    public NoleggioDTO toNoleggioDTO(Noleggio n)
    {
        NoleggioDTO noleggioDTO = new NoleggioDTO();
        noleggioDTO.setIdNoleggio(n.getId());
        noleggioDTO.setDataInizio(n.getDataInizio());
        noleggioDTO.setDataFine(n.getDataFine());
        noleggioDTO.setPrezzo(n.getPrezzo());
        noleggioDTO.setAutomobileDTO(automobileMapper.toNoleggioAutomobileDTO(n.getAutomobile()));
        noleggioDTO.setUtente(utenteMapper.toUtenteDTO(n.getUtente()));
        return noleggioDTO;
    }



    public List<NoleggioDTO> toNoleggioDTO(List<Noleggio> n)
    {
        if (n == null || n.isEmpty()) return new ArrayList<>();
        return n.stream().map(this::toNoleggioDTO).toList();
    }

}
