package org.elis.autonoleggio.services.impl;

import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.repositories.AutomobileRepository;
import org.elis.autonoleggio.services.def.AutomobileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AutomobileServiceImpl implements AutomobileService {

    private final AutomobileRepository automobileRepository;

    @Override
    public List<Automobile> findAll() {
        return automobileRepository.findAll().stream().sorted().toList();
    }

    @Override
    public Automobile create(Automobile automobile){
        if(automobile.getId()!=0)throw  new CustomResponseStatusException(HttpStatus.CONFLICT,"id","id già presente nell'aggiunta dell'automobile");
        return automobileRepository.save(automobile);
    }


    @Override
    public Automobile update(Automobile automobile){
        if(automobile.getId()==0)throw  new CustomResponseStatusException(HttpStatus.CONFLICT,"id","id non presente nell'aggiunta dell'automobile");
        return automobileRepository.save(automobile);
    }

    @Override
    public Automobile getById(long id){
        return automobileRepository.findById(id).orElse(null);
    }

    @Override
    public Automobile getByTarga(String targa) {
        return automobileRepository.findByTarga(targa).orElseThrow(()->new CustomResponseStatusException(HttpStatus.NOT_FOUND,"targa","nessuna auto con la targa selezionata"));
    }

    @Override
    public void delete(long id){
        Automobile a = getById(id);
        if(a == null) throw new CustomResponseStatusException(HttpStatus.NOT_FOUND,"id", "Automobile non trovata con l'id selezionato");
        automobileRepository.delete(a);
    }

    @Override
    public List<Automobile> findAllDisponibiliNellIntervallo(LocalDate dataInizio, LocalDate dataFine) {
        return automobileRepository.findAllDisponibiliNellIntervallo(dataInizio,dataFine);
    }
}
