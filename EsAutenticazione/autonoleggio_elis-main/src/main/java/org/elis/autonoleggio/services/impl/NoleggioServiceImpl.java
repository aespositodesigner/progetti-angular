package org.elis.autonoleggio.services.impl;

import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.repositories.NoleggioRepository;
import org.elis.autonoleggio.services.def.NoleggioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NoleggioServiceImpl implements NoleggioService {
    private final NoleggioRepository noleggioRepository;



    @Override
    public List<Noleggio> findAll()
    {
        return noleggioRepository.findAll().stream().sorted(Comparator.comparing(Noleggio::getDataInizio)).toList();
    }

    @Override
    public Noleggio getById(long id)
    {
        return noleggioRepository.findById(id).orElse(null);
    }

    @Override
    public Noleggio getByIdSecure(long id) {
        return noleggioRepository.findById(id).orElseThrow(()->new CustomResponseStatusException(HttpStatus.BAD_REQUEST,"id","nessuna fattura con l'id "+id));
    }

    @Override
    public void eliminaNoleggio(long id) {
        Noleggio n = getById(id);
        if(n == null) throw new CustomResponseStatusException(HttpStatus.NOT_FOUND,"id", "Noleggio non trovato con l'id selezionato");
        noleggioRepository.delete(n);
    }

    @Override
    public void chekNoleggiAttivi(long id) {
        if(noleggioRepository.existsByDataFineIsAfterAndAutomobile_Id(LocalDate.now(),id)) throw new CustomResponseStatusException(HttpStatus.FORBIDDEN,"noleggio","non puoi lavorare su un'auto che è già stata noleggiata");
    }

    @Override
    public Noleggio create(Noleggio n) {
        if(n.getId()!=0)throw  new CustomResponseStatusException(HttpStatus.CONFLICT,"id","id già presente nell'aggiunta del noleggio");
        return noleggioRepository.save(n);
    }

    @Override
    public Noleggio update(Noleggio n) {
        if(n.getId()==0)throw  new CustomResponseStatusException(HttpStatus.CONFLICT,"id","nessun id selezionato nell'aggiunta del noleggio");
        return noleggioRepository.save(n);
    }

    @Override
    public boolean isDisponibile(long id, LocalDate dataInizio, LocalDate dataFine) {
        dataInizio=dataInizio.minusDays(1);
        dataFine=dataFine.plusDays(1);
        List<Noleggio> noleggiInConflitto=noleggioRepository.noleggiInConflitto(id, dataInizio, dataFine);
        return noleggiInConflitto.isEmpty();
    }

    @Override
    public boolean isDisponibile(long id, LocalDate dataInizio, LocalDate dataFine, long idNoleggio) {
        dataInizio=dataInizio.minusDays(1);
        dataFine=dataFine.plusDays(1);
        List<Noleggio> noleggiInConflitto=noleggioRepository.noleggiInConflitto(id, dataInizio, dataFine,idNoleggio);
        return noleggiInConflitto.isEmpty();
    }

    @Override
    public List<Noleggio> findAllNoleggiByIdAutoNelPeriodo(long id, LocalDate dataInizio, LocalDate dataFine) {
        return noleggioRepository.findByIdAndDate(id, dataInizio, dataFine);
    }

    @Override
    public boolean chekDisponibilita(LocalDate data, List<Noleggio> noleggi){
        for(Noleggio n:noleggi){
            if((n.getDataInizio().isBefore(data)||n.getDataInizio().isEqual(data))&&(n.getDataFine().isAfter(data)||n.getDataFine().isEqual(data))) {
                return false;
            }
        }
        return true;
    }

    @Override
    public List<Noleggio> findByData(LocalDate dataInizio, LocalDate dataFine) {
        return noleggioRepository.findByDataIn(dataInizio,dataFine);
    }

    @Override
    public List<Noleggio> findAllByUtenteId(long id) {
        return noleggioRepository.findAllByUtente_Id(id);
    }
}
