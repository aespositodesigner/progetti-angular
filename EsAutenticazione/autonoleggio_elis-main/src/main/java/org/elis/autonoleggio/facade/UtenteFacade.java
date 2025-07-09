package org.elis.autonoleggio.facade;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.MergeNoleggio;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.mapper.AutomobileMapper;
import org.elis.autonoleggio.mapper.NoleggioMapper;
import org.elis.autonoleggio.services.def.AutomobileService;
import org.elis.autonoleggio.services.def.NoleggioService;
import org.elis.autonoleggio.services.def.PdfService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class UtenteFacade {
    private final AutomobileService automobileService;
    private final NoleggioService noleggioService;
    private final AutomobileMapper automobileMapper;
    private final NoleggioMapper noleggioMapper;
    private final PdfService pdfService;


    public AutomobileDTO findByTarga(String targa) {
        Automobile auto=automobileService.getByTarga(targa);
        return automobileMapper.toAutomobileDTO(auto);
    }

    public NoleggioDTO insert(MergeNoleggio nuovoNoleggio, Utente u) {
        Automobile a = automobileService.getByTarga(nuovoNoleggio.getTarga());
        if (a == null)
            throw new CustomResponseStatusException(HttpStatus.NOT_FOUND, "targa", "Automobile non trovata con la targa selezionata");
        if (!noleggioService.isDisponibile(a.getId(), nuovoNoleggio.getDataInizio(), nuovoNoleggio.getDataFine()))
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "noleggio", "automobile non disponibile nelle date inserite");
        Noleggio n = new Noleggio();
        n.setAutomobile(a);
        n.setDataInizio(nuovoNoleggio.getDataInizio());
        n.setDataFine(nuovoNoleggio.getDataFine());
        int giorniDiNoleggio = (int) ChronoUnit.DAYS.between(n.getDataInizio(), n.getDataFine());
        n.setPrezzo(giorniDiNoleggio * a.getPrezzo());
        n.setUtente(u);
        n = noleggioService.create(n);
        return noleggioMapper.toNoleggioDTO(n);
    }



    public NoleggioDTO getDatiRicevuta(long id) {
        Noleggio n=noleggioService.getById(id);
        return noleggioMapper.toNoleggioDTO(n);
    }

    public void generaFattura(long id, HttpServletResponse response){
        try {
            Noleggio n = noleggioService.getByIdSecure(id);
            pdfService.generaPdf(n, response);
        }catch (Exception e){
            if(e instanceof CustomResponseStatusException ex){throw ex;}
            throw new CustomResponseStatusException(HttpStatus.BAD_REQUEST, "fattura", e.getMessage());
        }
    }
}
