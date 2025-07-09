package org.elis.autonoleggio.services.impl;

import org.elis.autonoleggio.dtos.request.LoginRequest;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.exceptions.CustomResponseStatusException;
import org.elis.autonoleggio.repositories.AuthRepository;
import org.elis.autonoleggio.services.def.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthRepository authRepository;

    @Override
    public Utente findByUsername(String username){
        Optional<Utente> utente = this.authRepository.findByUsername(username);
        if(utente.isPresent()){return utente.get();}
        else{
            System.out.println("nessun utente con "+username+" trovato");
            return null;
        }
    }

    @Override
    public Utente login(LoginRequest loginRequest){
        String username = loginRequest.getUsername();
        String password = loginRequest.getPassword();
        try {
            Optional<Utente> utenteOpt = this.authRepository.findByUsernameAndPassword(username, password);
            if(utenteOpt.isPresent()){
                return utenteOpt.get();
            } else {
                throw new CustomResponseStatusException(HttpStatus.NOT_FOUND,"credenziali","nessun utente con le credenziali inserite");
            }
        } catch(Exception e){
            throw new CustomResponseStatusException(HttpStatus.NOT_FOUND,"credenziali","nessun utente con le credenziali inserite");
        }
    }

    @Override
    public void save(Utente utente) {
        authRepository.save(utente);
    }

}
