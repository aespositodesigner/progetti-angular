package org.elis.autonoleggio.repositories;

import org.elis.autonoleggio.entities.Automobile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AutomobileRepository extends JpaRepository<Automobile, Long> {

    Optional<Automobile> findByTarga(String targa);

    @Query("select a from Automobile a where a.id not in (select distinct a.id from Noleggio n join Automobile a on n.automobile.id = a.id where ((n.dataInizio>=:dIn and n.dataInizio<=:dFin) or (n.dataFine>=:dIn and n.dataFine<=:dFin) or (n.dataInizio>=:dIn and n.dataFine<=:dFin) or (n.dataInizio<=:dIn and n.dataFine>=:dFin))) order by a.marca asc,a.modello asc, a.prezzo asc")
    List<Automobile> findAllDisponibiliNellIntervallo(LocalDate dIn, LocalDate dFin);
}
