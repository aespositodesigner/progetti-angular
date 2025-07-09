package org.elis.autonoleggio.controllers.user;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.MergeNoleggio;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.facade.UtenteFacade;
import org.elis.autonoleggio.utilities.PathUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Tag(name = "metodi del cliente", description = "qui troverai tutte le operazioni chiamabili dal cliente tramite token jwt all'interno dell'applicazione")
public class UserController {

    private final UtenteFacade facade;

    @Operation(summary = "get automobile",description = "metodo da invocare per trovare un'automobile dal database partendo dalla targa")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "automobile trovata",content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = AutomobileDTO.class))),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna automobile presente con quella targa", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in get", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @GetMapping(PathUtil.FIND_AUTO_BY_TARGA_SERVICE)
    public ResponseEntity<AutomobileDTO> getAutomobile(@PathVariable("string") String targa){
        return ResponseEntity.ok(facade.findByTarga(targa));
    }

    @Operation(summary = "visualizza tutti i noleggi", description = "metodo da invocare per visualizzare i noleggi presenti")
    @PostMapping(PathUtil.AGGIUNGI_NOLEGGIO_SERVICE)
    public ResponseEntity<NoleggioDTO> insert(@Valid @RequestBody MergeNoleggio nuovoNoleggio, UsernamePasswordAuthenticationToken authentication) {
        Utente u=(Utente)authentication.getPrincipal();
        return ResponseEntity.status(HttpStatus.CREATED).body(facade.insert(nuovoNoleggio,u));
    }

    @Operation(summary = "get dati per ricevuta", description = "metodo da invocare per ottenere i dati per creare una fattura partendo dall'id")
    @PostMapping(PathUtil.GET_NOLEGGIO_BY_ID)
    public ResponseEntity<NoleggioDTO> findNoleggioByID(@PathVariable("long") long id) {
        NoleggioDTO n=facade.getDatiRicevuta(id);
        return ResponseEntity.ok(n);
    }

    @Operation(summary = "get ricevuta", description = "metodo da invocare per ottenere una ricevuta in pdf partendo dall'id")
    @PostMapping(PathUtil.GET_FATTURA)
    public ResponseEntity<Void> generaFattura(HttpServletResponse response,@PathVariable("long") long id) {
        facade.generaFattura(id,response);
        return ResponseEntity.ok().build();
    }
}
