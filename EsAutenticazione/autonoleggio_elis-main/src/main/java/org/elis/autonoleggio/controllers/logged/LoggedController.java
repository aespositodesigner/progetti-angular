package org.elis.autonoleggio.controllers.logged;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.UpdateNoleggio;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.facade.LoggedFacade;
import org.elis.autonoleggio.utilities.PathUtil;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "metodi dell'utente loggato", description = "qui troverai tutte le operazioni chiamabili sia dal cliente che dall'admin tramite token jwt all'interno dell'applicazione")
public class LoggedController {

    private final LoggedFacade facade;

    @Operation(summary = "visualizza tutte le auto",description = "metodo da invocare per visualizzare le auto presenti, le auto saranno ordinate per, marca, modello e prezzo")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "auto trovate", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,array = @ArraySchema( schema = @Schema(implementation = AutomobileDTO.class)))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in get", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @GetMapping(PathUtil.FIND_ALL_AUTO_SERVICE)
    public ResponseEntity<List<AutomobileDTO>> findAllAutomobiles() {
        return ResponseEntity.ok(facade.findAllAutomobili());
    }

    @Operation(summary = "modifica noleggio", description = "metodo da invocare per modificare un noleggio")
    @PutMapping(PathUtil.MODIFICA_NOLEGGIO_SERVICE)
    public ResponseEntity<NoleggioDTO> update(@Valid @RequestBody UpdateNoleggio noleggio, UsernamePasswordAuthenticationToken authentication) {
        Utente u=(Utente)authentication.getPrincipal();
        return ResponseEntity.ok(facade.update(noleggio,u));
    }

    @Operation(summary = "elimina noleggio", description = "metodo da invocare per eliminare un noleggio")
    @DeleteMapping(PathUtil.ELIMINA_NOLEGGIO_BY_ID_SERVICE)
    public ResponseEntity<String> delete(@PathVariable("long") long id,UsernamePasswordAuthenticationToken authentication) {
        Utente u=(Utente)authentication.getPrincipal();
        return ResponseEntity.ok(facade.deleteNoleggio(id,u));
    }

    @Operation(summary = "find all noleggi",description = "metodi dell'utente per visualizzare tutti i noleggi")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "foto aggiunta"),
            @ApiResponse(responseCode = "CONFLICT (409)", description = "si sta provando a violare un vincolo del database", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna automobile presente con quella targa", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "i parametri inseriti non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @GetMapping(PathUtil.FIND_ALL_NOLEGGI)
    public ResponseEntity<List<NoleggioDTO>> findAllNoleggi(UsernamePasswordAuthenticationToken upat) {
        Utente u=(Utente)upat.getPrincipal();
        return ResponseEntity.ok(facade.findAllNoleggi(u));
    }
}
