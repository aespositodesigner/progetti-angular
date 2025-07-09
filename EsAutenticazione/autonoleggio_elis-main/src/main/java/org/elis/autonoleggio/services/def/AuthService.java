package org.elis.autonoleggio.services.def;

import org.elis.autonoleggio.dtos.request.LoginRequest;
import org.elis.autonoleggio.entities.Utente;

public interface AuthService {

    Utente findByUsername(String username);

    Utente login(LoginRequest loginRequest);

    void save(Utente utente);
}
