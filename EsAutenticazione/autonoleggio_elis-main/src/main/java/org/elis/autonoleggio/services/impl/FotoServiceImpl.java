package org.elis.autonoleggio.services.impl;

import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.entities.Automobile;
import org.elis.autonoleggio.entities.Foto;
import org.elis.autonoleggio.repositories.FotoRepository;
import org.elis.autonoleggio.services.def.FotoSevice;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FotoServiceImpl implements FotoSevice {

    private final FotoRepository repo;


    @Override
    public List<Foto> addAll(List<String> foto, Automobile auto) {
        List<Foto> fotoList = foto.stream().map(p-> createFoto(p,auto)).toList();
        auto.setFotos(fotoList);
        return repo.saveAll(fotoList);
    }

    @Override
    public void removeAll(long idAuto) {
        repo.deleteAllByIdAuto(idAuto);
    }

    @Override
    public void add(Foto foto) {
        repo.save(foto);
    }

    @Override
    public void remove(String path, String targa) {
        repo.deleteByTargaAndPath(targa,path);
    }

    private Foto createFoto(String path, Automobile auto) {
        Foto foto = new Foto();
        foto.setPath(path);
        foto.setAutomobile(auto);
        return foto;
    }
}
