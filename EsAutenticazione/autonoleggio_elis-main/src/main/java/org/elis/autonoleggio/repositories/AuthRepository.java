package org.elis.autonoleggio.repositories;

import org.elis.autonoleggio.entities.Utente;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AuthRepository extends JpaRepository<Utente, Long> {
    Optional<Utente> findByUsername(String username);

    Optional<Utente> findByUsernameAndPassword(String username, String password);

}
