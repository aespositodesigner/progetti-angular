package org.elis.autonoleggio.facade;

import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.dtos.request.DateControllerRequest;
import org.elis.autonoleggio.dtos.request.FotoRequest;
import org.elis.autonoleggio.dtos.request.MergeAutomobile;
import org.elis.autonoleggio.dtos.response.AutomobileDTO;
import org.elis.autonoleggio.dtos.response.NoleggioDTO;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Foto;
import org.elis.autonoleggio.entities.Noleggio;
import org.elis.autonoleggio.mapper.AutomobileMapper;
import org.elis.autonoleggio.mapper.NoleggioMapper;
import org.elis.autonoleggio.services.def.AutomobileService;
import org.elis.autonoleggio.services.def.FotoSevice;
import org.elis.autonoleggio.services.def.NoleggioService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminFacade {

    private final AutomobileService automobileService;
    private final FotoSevice fotoSevice;
    private final NoleggioService noleggioService;
    private final AutomobileMapper automobileMapper;
    private final NoleggioMapper noleggioMapper;


    public AutomobileDTO insertAutomobile(MergeAutomobile nuovaAutomobile){
        Automobile auto=automobileMapper.toAutomobile(nuovaAutomobile);
        auto=automobileService.create(auto);
        List<Foto> fotos = fotoSevice.addAll(nuovaAutomobile.getPaths(), auto);
        auto.setFotos(fotos);
        return automobileMapper.toAutomobileDTO(auto);
    }
    public AutomobileDTO updateAutomobile(MergeAutomobile automobile){
        Automobile a = automobileService.getByTarga(automobile.getTarga());
        noleggioService.chekNoleggiAttivi(a.getId());
        a=automobileMapper.toAutomobile(automobile,a);
        a= automobileService.update(a);
        fotoSevice.removeAll(a.getId());
        List<Foto> fotos = fotoSevice.addAll(automobile.getPaths(), a);
        a.setFotos(fotos);
        return automobileMapper.toAutomobileDTO(a);
    }

    public void deleteAutomobile(String targa){
        Automobile auto=automobileService.getByTarga(targa);
        noleggioService.chekNoleggiAttivi(auto.getId());
        fotoSevice.removeAll(auto.getId());
        automobileService.delete(auto.getId());
    }

    public void addFoto(FotoRequest request) {
        Automobile auto=automobileService.getByTarga(request.getTarga());
        Foto foto =new Foto();
        foto.setAutomobile(auto);
        foto.setPath(request.getPath());
        fotoSevice.add(foto);
    }

    public void removeFoto(FotoRequest request) {
        fotoSevice.remove(request.getPath(), request.getTarga());
    }


    public List<NoleggioDTO> findNoleggi(DateControllerRequest request) {
        List<Noleggio> n= noleggioService.findByData(request.getDataInizio(),request.getDataFine());
        return noleggioMapper.toNoleggioDTO(n);
    }
}
