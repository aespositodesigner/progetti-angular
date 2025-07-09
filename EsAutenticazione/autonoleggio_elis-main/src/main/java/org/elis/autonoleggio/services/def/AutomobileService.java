package org.elis.autonoleggio.services.def;

import org.elis.autonoleggio.entities.Automobile;

import java.time.LocalDate;
import java.util.List;

public interface AutomobileService {
    List<Automobile> findAll();

    Automobile create(Automobile automobile);

    Automobile update(Automobile automobile);

    Automobile getById(long id);

    Automobile getByTarga(String targa);

    void delete(long id);

    List<Automobile> findAllDisponibiliNellIntervallo(LocalDate dataInizio, LocalDate dataFine);
}
