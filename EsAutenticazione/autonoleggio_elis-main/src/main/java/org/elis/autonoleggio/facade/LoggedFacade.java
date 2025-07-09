package org.elis.autonoleggio.facade;

import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.UpdateNoleggio;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.entities.Ruolo;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.mapper.AutomobileMapper;
import org.elis.autonoleggio.mapper.NoleggioMapper;
import org.elis.autonoleggio.services.def.AutomobileService;
import org.elis.autonoleggio.services.def.NoleggioService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LoggedFacade {
    private final AutomobileService automobileService;
    private final NoleggioService noleggioService;
    private final AutomobileMapper automobileMapper;
    private final NoleggioMapper noleggioMapper;

    public List<AutomobileDTO> findAllAutomobili() {
        List<Automobile> a=automobileService.findAll();
        return automobileMapper.toAutomobileDTOList(a);
    }

    public NoleggioDTO update(UpdateNoleggio noleggio, Utente u) {
        Automobile a = automobileService.getByTarga(noleggio.getTarga());
        if (a == null)
            throw new CustomResponseStatusException(HttpStatus.NOT_FOUND, "targa", "Automobile non trovata con la targa selezionata");
        Noleggio n = noleggioService.getById(noleggio.getId());
        if(n==null) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "id", "nessun noleggio con questo id");
        }
        if(n.getUtente().getId()!=u.getId()&&u.getRuolo()!= Ruolo.ADMIN) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "utente", "non puoi modificare un noleggio non tuo se non sei un admin");
        }
        LocalDate dataMinimaModifica=LocalDate.now().minusDays(2);
        if(u.getRuolo().equals(Ruolo.UTENTE)&&n.getDataInizio().isBefore(dataMinimaModifica)) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "dataInizio", "non puoi modificare un noleggio a meno di 48 ore dall'inizio");
        }
        if (!noleggioService.isDisponibile(a.getId(), noleggio.getDataInizio(), noleggio.getDataFine(),noleggio.getId())) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "noleggio", "automobile non disponibile nelle date inserite");
        }
        boolean modificato= false;
        if(!n.getAutomobile().getTarga().equals(noleggio.getTarga())) {
            modificato = true;
            n.setAutomobile(a);
        }
        if(!n.getDataInizio().equals(noleggio.getDataInizio())) {
            modificato = true;
            n.setDataInizio(n.getDataInizio());
        }
        if(!n.getDataFine().equals(noleggio.getDataFine())) {
            modificato = true;
            n.setDataFine(n.getDataFine());
        }
        if(modificato) {
            int giorniDiNoleggio = (int) ChronoUnit.DAYS.between(n.getDataInizio(), n.getDataFine());
            n.setPrezzo(giorniDiNoleggio * a.getPrezzo());
            n=noleggioService.update(n);
        }
        return noleggioMapper.toNoleggioDTO(n);
    }

    public String deleteNoleggio(@PathVariable("id") long id, Utente u) {
        Noleggio n = noleggioService.getById(id);
        if(n==null) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "id", "nessun noleggio con questo id");
        }
        if(n.getUtente().getId()!=u.getId()&&u.getRuolo()!= Ruolo.ADMIN) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "utente", "non puoi eliminare un noleggio non tuo se non sei un admin");
        }
        LocalDate dataMinimaModifica=LocalDate.now().minusDays(2);
        if(u.getRuolo().equals(Ruolo.UTENTE)&&n.getDataInizio().isBefore(dataMinimaModifica)) {
            throw new CustomResponseStatusException(HttpStatus.FORBIDDEN, "dataInizio", "non puoi eliminare un noleggio a meno di 48 ore dall'inizio");
        }
        noleggioService.eliminaNoleggio(id);
        return "Noleggio eliminato";
    }

    public List<NoleggioDTO> findAllNoleggi(Utente richiedente) {
        List<Noleggio> n;
        if(richiedente.getRuolo()==Ruolo.UTENTE){
            n=noleggioService.findAllByUtenteId(richiedente.getId());
        }else {
            n = noleggioService.findAll();
        }
        return noleggioMapper.toNoleggioDTO(n);
    }
}
