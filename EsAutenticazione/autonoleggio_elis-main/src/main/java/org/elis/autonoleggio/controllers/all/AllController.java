package org.elis.autonoleggio.controllers.all;

import io.swagger.v3.oas.annotations.media.ArraySchema;
import org.elis.autonoleggio.dtos.request.DateControllerRequest;
import org.elis.autonoleggio.dtos.request.FindDisponibilitaRequest;
import org.elis.autonoleggio.dtos.request.LoginRequest;
import org.elis.autonoleggio.dtos.request.RegistrazioneRequest;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.DisponibilitaDTO;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.facade.AllFacade;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.utilities.PathUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "metodi per tutti", description = "sono tutti i metodi da chiamare senza utente")
public class AllController {

    private final AllFacade facade;

    @Operation(summary = "login",description = "metodo da invocare per effettuare la login e prendere il token, le credenziali standard sono per l'admin {username: 'admin@elis.org' password:'P4ssw0rd!1'} per l'utente {username: 'utente@elis.org' password:'P4ssw0rd!1'}")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "utente trovato (all'interno dell'header troverai il token)"),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna utente con le credenziali inserite", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "credenziali inserite non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @PostMapping(PathUtil.LOGIN_SERVICE)
    public ResponseEntity<Void> login(@Valid  @RequestBody LoginRequest request){
        return ResponseEntity.status(HttpStatus.OK).header("Authorization", facade.login(request)).build();
    }

    @Operation(summary = "registra",description = "metodo da invocare per effettuare la registrazione di un nuovo utente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "utente registrato"),
            @ApiResponse(responseCode = "NOT ACCEPTABLE (406)", description = "email già esistente all'interno del db", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "i dati inseriti non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @PostMapping(PathUtil.REGISTRAZIONE_SERVICE)
    public ResponseEntity<Void> registra(@Valid  @RequestBody RegistrazioneRequest request){
        facade.registrazione(request);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @Operation(summary = "get automobili disponibili",description = "metodo da invocare per vedere quali automobili sono disponibili in un determinato periodo")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "elenco delle automobili disponibili", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,array = @ArraySchema( schema = @Schema(implementation = AutomobileDTO.class)))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in get", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @PostMapping(PathUtil.FIND_ALL_AUTO_DISPONIBILI)
    public ResponseEntity<List<AutomobileDTO>> getAutomobile(@Valid @RequestBody DateControllerRequest request){
        return ResponseEntity.ok(facade.findByDate(request));
    }

    @Operation(summary = "get disponibilità", description = "metodo da invocare per visualizzare le disponibilità in questo mese dell'auto")
    @PostMapping(PathUtil.FIND_DISPONIBILITA_PER_TARGA_E_MESE)
    public ResponseEntity<DisponibilitaDTO> findDisponibilita(@Valid @RequestBody FindDisponibilitaRequest request) {
        return ResponseEntity.ok(facade.getDisponibilita(request));
    }

}
