package org.elis.autonoleggio.repositories;

import org.elis.autonoleggio.entities.Noleggio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface NoleggioRepository extends JpaRepository<Noleggio, Long>
{

    boolean existsByDataFineIsAfterAndAutomobile_Id(LocalDate dataFine,long id);

    @Query("select n from Noleggio n where ((n.dataInizio>=:dIn and n.dataInizio<=:dFin) or (n.dataFine>=:dIn and n.dataFine<=:dFin) or (n.dataInizio>=:dIn and n.dataFine<=:dFin) or (n.dataInizio<=:dIn and n.dataFine>=:dFin)) and n.automobile.id = :idAuto")
    List<Noleggio> noleggiInConflitto(long idAuto, LocalDate dIn, LocalDate dFin);

    @Query("select n from Noleggio n where ((n.dataInizio>=:dIn and n.dataInizio<=:dFin) or (n.dataFine>=:dIn and n.dataFine<=:dFin) or (n.dataInizio>=:dIn and n.dataFine<=:dFin) or (n.dataInizio<=:dIn and n.dataFine>=:dFin)) and n.automobile.id = :idAuto and n.id != :idNoleggio")
    List<Noleggio> noleggiInConflitto(long idAuto, LocalDate dIn, LocalDate dFin, long idNoleggio);

    @Query("select n from Noleggio n where ((n.dataInizio>=:dIn and n.dataInizio<=:dFin) or (n.dataFine>=:dIn and n.dataFine<=:dFin)) and n.automobile.id = :idAuto")
    List<Noleggio> findByIdAndDate(long idAuto, LocalDate dIn, LocalDate dFin);

    @Query("select n from Noleggio n where n.dataInizio >= :dataInizio and n.dataFine<= :dataFine")
    List<Noleggio> findByDataIn(LocalDate dataInizio, LocalDate dataFine);

    List<Noleggio> findAllByUtente_Id(long idUtente);
}
