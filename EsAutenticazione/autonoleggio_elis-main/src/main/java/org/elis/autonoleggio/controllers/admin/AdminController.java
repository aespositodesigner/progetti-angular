package org.elis.autonoleggio.controllers.admin;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.DateControllerRequest;
import org.elis.autonoleggio.dtos.request.FotoRequest;
import org.elis.autonoleggio.dtos.request.MergeAutomobile;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.facade.AdminFacade;
import org.elis.autonoleggio.utilities.PathUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "metodi dell'Admin", description = "qui troverai tutte le operazioni chiamabili dall'admin tramite token jwt all'interno dell'applicazione")
public class AdminController {

    private final AdminFacade facade;

    @Operation(summary = "aggiungi automobile",description = "metodo da invocare per aggiungere una nuova automobile")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "CREATED (201)", description = "automobile creata",content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = AutomobileDTO.class))),
            @ApiResponse(responseCode = "CONFLICT (409)", description = "si sta provando a violare un vincolo del database", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "i parametri inseriti non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })


    @PostMapping(PathUtil.AGGIUNGI_AUTO_SERVICE)
    public ResponseEntity<AutomobileDTO> insert(@Valid @RequestBody MergeAutomobile nuovaAutomobile){
        return ResponseEntity.status(HttpStatus.CREATED).body(facade.insertAutomobile(nuovaAutomobile));
    }
    @Operation(summary = "modifica automobile",description = "metodo da invocare per modificare un'automobile già presente")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "automobile modificata",content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = AutomobileDTO.class))),
            @ApiResponse(responseCode = "CONFLICT (409)", description = "si sta provando a violare un vincolo del database", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna automobile presente con quell'id", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "i parametri inseriti non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in put", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })


    @PutMapping(PathUtil.MODIFICA_AUTO_SERVICE)
    public ResponseEntity<AutomobileDTO> update(@Valid @RequestBody MergeAutomobile automobile){
        return ResponseEntity.ok(facade.updateAutomobile(automobile));
    }
    @Operation(summary = "elimina automobile",description = "metodo da invocare per cancellare un'automobile dal database")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "automobile modificata",content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = AutomobileDTO.class))),
            @ApiResponse(responseCode = "CONFLICT (409)", description = "si sta provando a violare un vincolo del database", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna automobile presente con quell'id", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "quello inserito come id non è un intero", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in delete", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })


    @DeleteMapping(PathUtil.ELIMINA_AUTO_BY_TARGA_SERVICE)
    public ResponseEntity<String> delete(@PathVariable("string") String targa){
        facade.deleteAutomobile(targa);
        return ResponseEntity.ok("Automobile eliminata con successo");
    }

    @Operation(summary = "aggiungi foto",description = "metodo da invocare per aggiungere una foto a un'auto partendo dalla taga e dal path")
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
    @PostMapping(PathUtil.ADD_FOTO_SERVICE)
    public ResponseEntity<Void> add(@Valid @RequestBody FotoRequest request){
        facade.addFoto(request);
        return ResponseEntity.ok().build();
    }

    @Operation(summary = "elimina foto",description = "metodo da invocare per eliminare una photo da un'auto partendo dalla taga e dal path")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "foto eliminata"),
            @ApiResponse(responseCode = "CONFLICT (409)", description = "si sta provando a violare un vincolo del database", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "NOT FOUND (404)", description = "nessuna automobile presente con quella targa", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "BAD REQUEST (400)", description = "i parametri inseriti non rispettano i canoni per la request", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "I'M A TEAPOT (418)", description = "non hai inserito il body", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "UNAUTHORIZED (401)", description = "il token è di un utente che non ha i diritti per questo metodo", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class))),
            @ApiResponse(responseCode = "FORBIDDEN (403)", description = "non hai inserito il token di authentication", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @PostMapping(PathUtil.ELIMINA_FOTO_SERVICE)
    public ResponseEntity<Void> delete(@Valid @RequestBody FotoRequest request){
        facade.removeFoto(request);
        return ResponseEntity.ok().build();
    }

    @Operation(summary = "get noleggi per data",description = "metodo da invocare per vedere quali noleggi sono iniziati in un determinato periodo")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "OK (200)", description = "elenco dei noleggi trovati", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,array = @ArraySchema( schema = @Schema(implementation = NoleggioDTO.class)))),
            @ApiResponse(responseCode = "METHOD NOT ALLOWED (405)", description = "devi chiamare il metodo in post", content = @Content(mediaType = MediaType.APPLICATION_JSON_VALUE,schema = @Schema(implementation = MessageDTO.class)))
    })
    @PostMapping(PathUtil.FIND_ALL_NOLEGGI_BY_DATA)
    public ResponseEntity<List<NoleggioDTO>> findByData(@RequestBody DateControllerRequest request) {
        List<NoleggioDTO> noleggi= facade.findNoleggi(request);
        return ResponseEntity.ok(noleggi);
    }
}
