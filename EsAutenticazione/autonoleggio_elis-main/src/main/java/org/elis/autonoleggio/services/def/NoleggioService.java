package org.elis.autonoleggio.services.def;

import org.elis.autonoleggio.entities.Noleggio;

import java.time.LocalDate;
import java.util.List;

public interface NoleggioService
{
    List<Noleggio> findAll();

    Noleggio getById(long id);
    Noleggio getByIdSecure(long id);

    void eliminaNoleggio(long id);

    void chekNoleggiAttivi(long id);

    Noleggio create(Noleggio n);

    Noleggio update(Noleggio n);

    boolean isDisponibile(long id, LocalDate dataInizio, LocalDate dataFine);

    boolean isDisponibile(long id, LocalDate dataInizio, LocalDate dataFine,long idNoleggio);

    List<Noleggio> findAllNoleggiByIdAutoNelPeriodo(long id, LocalDate dataInizio, LocalDate dataFine);

    boolean chekDisponibilita(LocalDate data, List<Noleggio> noleggi);

    List<Noleggio> findByData(LocalDate dataInizio, LocalDate dataFine);

    List<Noleggio> findAllByUtenteId(long id);
}
