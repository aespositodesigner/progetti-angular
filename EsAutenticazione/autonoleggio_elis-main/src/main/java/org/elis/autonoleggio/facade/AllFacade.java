package org.elis.autonoleggio.facade;

import org.elis.autonoleggio.dtos.request.DateControllerRequest;
import org.elis.autonoleggio.dtos.request.FindDisponibilitaRequest;
import org.elis.autonoleggio.dtos.request.LoginRequest;
import org.elis.autonoleggio.dtos.request.RegistrazioneRequest;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.DisponibilitaDTO;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.entities.Ruolo;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.mapper.AutomobileMapper;
import org.elis.autonoleggio.security.TokenUtil;
import org.elis.autonoleggio.services.def.AuthService;
import org.elis.autonoleggio.services.def.AutomobileService;
import org.elis.autonoleggio.services.def.GestorePasswordService;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.services.def.NoleggioService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AllFacade {

    private final AuthService authService;
    private final GestorePasswordService gestorePasswordService;
    private final AutomobileService automobileService;
    private final TokenUtil tokenUtil;
    private final AutomobileMapper automobileMapper;
    private final NoleggioService noleggioService;

    public String login(LoginRequest request) {
        request.setPassword(gestorePasswordService.codificaPassword(request.getPassword()));
        Utente utente = authService.login(request);
        return tokenUtil.generaToken(utente);
    }

    public void registrazione(RegistrazioneRequest request) {
        if(!request.password().equals(request.passwordConfirm()))throw new CustomResponseStatusException(HttpStatus.BAD_REQUEST,"password","password e passwordCorf non corrispondono");
        Utente utente = new Utente();
        utente.setNome(request.nome());
        utente.setCognome(request.cognome());
        utente.setPassword(gestorePasswordService.codificaPassword(request.password()));
        utente.setRuolo(Ruolo.UTENTE);
        utente.setUsername(request.email());
        authService.save(utente);
    }

    public List<AutomobileDTO> findByDate(DateControllerRequest request) {
        if(request.getDataInizio().isAfter(request.getDataFine())||request.getDataInizio().isEqual(request.getDataFine()))throw new CustomResponseStatusException(HttpStatus.BAD_REQUEST,"durata","la durata deve essere almeno di 1 giorno");
        List<Automobile> auto= automobileService.findAllDisponibiliNellIntervallo(request.getDataInizio(),request.getDataFine());
        return automobileMapper.toAutomobileDTOList(auto);
    }

    public DisponibilitaDTO getDisponibilita(FindDisponibilitaRequest request) {
        Automobile a=automobileService.getByTarga(request.getTarga());
        int mese=request.getMese()+1;
        int anno= LocalDate.now().getYear()+((LocalDate.now().getMonthValue()>mese)?1:0);
        LocalDate dataInizio=LocalDate.of(anno,mese,1).minusDays(1);
        LocalDate dataFine=LocalDate.of(mese==12?anno+1:anno,mese==12?1:mese+1,1);
        List<Noleggio> noleggi= noleggioService.findAllNoleggiByIdAutoNelPeriodo(a.getId(),dataInizio,dataFine);
        DisponibilitaDTO response=new DisponibilitaDTO();
        response.setTarga(request.getTarga());
        dataInizio=dataInizio.plusDays(1);
        while (dataInizio.isBefore(dataFine)) {
            response.addGiorno(dataInizio.getDayOfMonth()-1,noleggioService.chekDisponibilita(dataInizio,noleggi));
            dataInizio=dataInizio.plusDays(1);
        }
        return response;

    }
}
